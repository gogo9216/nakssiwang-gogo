package com.lakelegend.fishing;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.Manifest;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import android.content.pm.PackageManager;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Looper;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.view.Display;
import android.view.Surface;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Hosts the Three.js game in a full-screen WebView and exposes the phone's
 * motion sensors and vibrator to JavaScript through the "FishingNative" bridge.
 */
public class MainActivity extends Activity implements SensorEventListener, LocationListener {

    private static final int REQ_LOCATION = 41;
    private static final int REQ_STORAGE = 42;
    private static final String PHOTO_DIR = "낚시왕고고";
    private LocationManager locationManager;
    private volatile boolean locationWanted = false;
    private boolean locationRunning = false;

    private WebView webView;
    private SensorManager sensorManager;
    private Sensor gravitySensor;
    private Sensor accelSensor;
    private Sensor gyroSensor;
    private Vibrator vibrator;

    // Sensor values already remapped to the current screen orientation.
    private final float[] gravity = {0f, 9.81f, 0f};
    private final float[] gyro = {0f, 0f, 0f};
    private final float[] lowPassAccel = {0f, 9.81f, 0f};
    private volatile boolean hasGyro = false;
    private volatile boolean sensorsWanted = true; // off when the player turns motion controls off (saves battery)
    private boolean sensorsRunning = false;
    private volatile long lastSensorTime = 0;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        sensorManager = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        if (sensorManager != null) {
            gravitySensor = sensorManager.getDefaultSensor(Sensor.TYPE_GRAVITY);
            accelSensor = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
            gyroSensor = sensorManager.getDefaultSensor(Sensor.TYPE_GYROSCOPE);
        }
        if (Build.VERSION.SDK_INT >= 31) {
            VibratorManager vm = (VibratorManager) getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
            vibrator = vm != null ? vm.getDefaultVibrator() : null;
        } else {
            vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
        }

        locationManager = (LocationManager) getSystemService(Context.LOCATION_SERVICE);

        webView = new WebView(this);
        webView.setBackgroundColor(0xFF000000);
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        webView.addJavascriptInterface(new Bridge(), "FishingNative");
        setContentView(webView);
        hideSystemUi();

        webView.loadUrl("file:///android_asset/game/index.html");
    }

    private void hideSystemUi() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            webView.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUi();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (sensorsWanted) startSensors();
        if (locationWanted) startLocationUpdates();
        if (webView != null) {
            webView.onResume();
            webView.evaluateJavascript("window.onNativeResume && window.onNativeResume()", null);
        }
    }

    @Override
    protected void onPause() {
        stopSensors();
        if (vibrator != null) vibrator.cancel();
        stopLocationUpdates();
        if (webView != null) {
            webView.evaluateJavascript("window.onNativePause && window.onNativePause()", null);
            webView.onPause();
        }
        super.onPause();
    }

    private void startSensors() {
        if (sensorManager == null || sensorsRunning) return;
        if (gravitySensor != null) {
            sensorManager.registerListener(this, gravitySensor, SensorManager.SENSOR_DELAY_GAME);
        } else if (accelSensor != null) {
            sensorManager.registerListener(this, accelSensor, SensorManager.SENSOR_DELAY_GAME);
        }
        if (gyroSensor != null) {
            sensorManager.registerListener(this, gyroSensor, SensorManager.SENSOR_DELAY_GAME);
        }
        sensorsRunning = true;
    }

    private void stopSensors() {
        if (sensorManager != null && sensorsRunning) sensorManager.unregisterListener(this);
        sensorsRunning = false;
    }

    @Override
    protected void onDestroy() {
        if (webView != null) webView.destroy();
        super.onDestroy();
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        webView.evaluateJavascript("(window.onAndroidBack && window.onAndroidBack()) ? 'y' : 'n'", value -> {
            if (value == null || !value.contains("y")) {
                MainActivity.super.onBackPressed();
            }
        });
    }

    private int displayRotation() {
        Display d;
        if (Build.VERSION.SDK_INT >= 30) {
            d = getDisplay();
        } else {
            d = getWindowManager().getDefaultDisplay();
        }
        return d != null ? d.getRotation() : Surface.ROTATION_0;
    }

    /** Converts device axes to screen axes (x = right, y = up, z = out of the screen). */
    private void remap(float[] in, float[] out) {
        float x = in[0], y = in[1], z = in[2];
        switch (displayRotation()) {
            case Surface.ROTATION_90:
                out[0] = -y; out[1] = x; break;
            case Surface.ROTATION_180:
                out[0] = -x; out[1] = -y; break;
            case Surface.ROTATION_270:
                out[0] = y; out[1] = -x; break;
            default:
                out[0] = x; out[1] = y; break;
        }
        out[2] = z;
    }

    private final float[] tmp = new float[3];

    @Override
    public void onSensorChanged(SensorEvent event) {
        int type = event.sensor.getType();
        if (type == Sensor.TYPE_GRAVITY) {
            remap(event.values, tmp);
            synchronized (gravity) {
                gravity[0] = tmp[0]; gravity[1] = tmp[1]; gravity[2] = tmp[2];
            }
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            // No gravity sensor: low-pass the accelerometer to estimate gravity.
            remap(event.values, tmp);
            final float a = 0.15f;
            for (int i = 0; i < 3; i++) lowPassAccel[i] += (tmp[i] - lowPassAccel[i]) * a;
            synchronized (gravity) {
                System.arraycopy(lowPassAccel, 0, gravity, 0, 3);
            }
        } else if (type == Sensor.TYPE_GYROSCOPE) {
            remap(event.values, tmp);
            synchronized (gyro) {
                gyro[0] = tmp[0]; gyro[1] = tmp[1]; gyro[2] = tmp[2];
            }
            hasGyro = true;
        }
        lastSensorTime = System.currentTimeMillis();
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) { }

    // ------------------------------------------------------------ location (GPS)
    private boolean hasLocationPermission() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private void sendLocationStatus(String status) {
        if (webView != null) webView.evaluateJavascript("window.onNativeLocationStatus && window.onNativeLocationStatus('" + status + "')", null);
    }

    @SuppressLint("MissingPermission")
    private void startLocationUpdates() {
        if (locationManager == null) { sendLocationStatus("unavailable"); return; }
        if (!hasLocationPermission()) {
            requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, REQ_LOCATION);
            return;
        }
        if (locationRunning) return;
        boolean any = false;
        for (String provider : new String[]{LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER}) {
            try {
                if (!locationManager.isProviderEnabled(provider)) continue;
                Location last = locationManager.getLastKnownLocation(provider);
                if (last != null) onLocationChanged(last);
                locationManager.requestLocationUpdates(provider, 15000, 25f, this, Looper.getMainLooper());
                any = true;
            } catch (Exception ignored) { }
        }
        locationRunning = any;
        sendLocationStatus(any ? "on" : "off");
    }

    private void stopLocationUpdates() {
        if (locationManager != null && locationRunning) {
            try { locationManager.removeUpdates(this); } catch (Exception ignored) { }
        }
        locationRunning = false;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_STORAGE) {
            boolean ok = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (webView != null) webView.evaluateJavascript("window.onNativeStorage && window.onNativeStorage(" + ok + ")", null);
            return;
        }
        if (requestCode != REQ_LOCATION) return;
        if (hasLocationPermission()) startLocationUpdates();
        else sendLocationStatus("denied");
    }

    @Override
    public void onLocationChanged(Location loc) {
        if (webView == null || loc == null) return;
        final String js = "window.onNativeLocation && window.onNativeLocation(" + loc.getLatitude() + "," + loc.getLongitude() + "," + loc.getAccuracy() + ")";
        runOnUiThread(() -> webView.evaluateJavascript(js, null));
    }

    @Override
    public void onProviderEnabled(String provider) { }

    @Override
    public void onProviderDisabled(String provider) { }

    @Override
    public void onStatusChanged(String provider, int status, Bundle extras) { }

    /** Methods callable from JavaScript as window.FishingNative.xxx(). */
    private class Bridge {

        /** motion controls on/off: the sensors only run while they are used */
        @JavascriptInterface
        public void setSensorsActive(boolean on) {
            sensorsWanted = on;
            runOnUiThread(() -> { if (on) startSensors(); else stopSensors(); });
        }

        @JavascriptInterface
        public String getSensors() {
            float gx, gy, gz, wx, wy, wz;
            synchronized (gravity) { gx = gravity[0]; gy = gravity[1]; gz = gravity[2]; }
            synchronized (gyro) { wx = gyro[0]; wy = gyro[1]; wz = gyro[2]; }
            boolean fresh = System.currentTimeMillis() - lastSensorTime < 1000;
            return gx + "," + gy + "," + gz + "," + wx + "," + wy + "," + wz + ","
                    + (hasGyro ? 1 : 0) + "," + (fresh ? 1 : 0);
        }

        @JavascriptInterface
        public boolean hasVibrator() {
            return vibrator != null && vibrator.hasVibrator();
        }

        @JavascriptInterface
        public boolean hasAmplitudeControl() {
            return vibrator != null && vibrator.hasAmplitudeControl();
        }

        @JavascriptInterface
        public void vibrate(int ms, int amplitude) {
            if (vibrator == null || ms <= 0) return;
            int amp = Math.max(1, Math.min(255, amplitude));
            try {
                if (vibrator.hasAmplitudeControl()) {
                    vibrator.vibrate(VibrationEffect.createOneShot(ms, amp));
                } else {
                    // Without amplitude control, emulate weaker buzzes with shorter pulses.
                    int scaled = Math.max(8, (int) (ms * Math.max(0.25f, amp / 255f)));
                    vibrator.vibrate(VibrationEffect.createOneShot(scaled, VibrationEffect.DEFAULT_AMPLITUDE));
                }
            } catch (Exception ignored) { }
        }

        /** timings / amplitudes are comma-separated lists of equal length; amplitude 0 = pause. */
        @JavascriptInterface
        public void pattern(String timingsCsv, String ampsCsv) {
            if (vibrator == null) return;
            try {
                String[] ts = timingsCsv.split(",");
                String[] as = ampsCsv.split(",");
                int n = Math.min(ts.length, as.length);
                long[] timings = new long[n];
                int[] amps = new int[n];
                for (int i = 0; i < n; i++) {
                    timings[i] = Long.parseLong(ts[i].trim());
                    amps[i] = Math.max(0, Math.min(255, Integer.parseInt(as[i].trim())));
                }
                if (vibrator.hasAmplitudeControl()) {
                    vibrator.vibrate(VibrationEffect.createWaveform(timings, amps, -1));
                } else {
                    for (int i = 0; i < n; i++) if (amps[i] > 0) amps[i] = 255;
                    vibrator.vibrate(VibrationEffect.createWaveform(timings, amps, -1));
                }
            } catch (Exception ignored) { }
        }

        @JavascriptInterface
        public void cancelVibration() {
            if (vibrator != null) vibrator.cancel();
        }

        /** asks for the location permission if needed and starts sending window.onNativeLocation(lat, lon, acc) */
        @JavascriptInterface
        public void startLocation() {
            locationWanted = true;
            runOnUiThread(MainActivity.this::startLocationUpdates);
        }

        /**
         * saves a photo (base64 JPEG) into the phone's gallery under Pictures/낚시왕고고.
         * Returns "ok:<content uri>" (shareable), "ok" (saved, older phones), "perm" (asked for the
         * storage permission: try again) or "fail".
         */
        @JavascriptInterface
        public String savePhoto(String b64, String name) {
            try {
                byte[] bytes = Base64.decode(b64, Base64.DEFAULT);
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentResolver cr = getContentResolver();
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.Images.Media.DISPLAY_NAME, name);
                    v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
                    v.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/" + PHOTO_DIR);
                    v.put(MediaStore.Images.Media.IS_PENDING, 1);
                    Uri uri = cr.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                    if (uri == null) return "fail";
                    try (OutputStream os = cr.openOutputStream(uri)) { os.write(bytes); }
                    v.clear();
                    v.put(MediaStore.Images.Media.IS_PENDING, 0);
                    cr.update(uri, v, null, null);
                    return "ok:" + uri;
                }
                if (checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                    runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, REQ_STORAGE));
                    return "perm";
                }
                File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), PHOTO_DIR);
                if (!dir.exists() && !dir.mkdirs()) return "fail";
                File f = new File(dir, name);
                try (FileOutputStream os = new FileOutputStream(f)) { os.write(bytes); }
                MediaScannerConnection.scanFile(MainActivity.this, new String[]{f.getAbsolutePath()}, new String[]{"image/jpeg"}, null);
                return "ok";
            } catch (Exception e) {
                return "fail";
            }
        }

        /** opens the share sheet for a photo saved by savePhoto */
        @JavascriptInterface
        public void sharePhoto(String uri) {
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType("image/jpeg");
                    i.putExtra(Intent.EXTRA_STREAM, Uri.parse(uri));
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(Intent.createChooser(i, "사진 공유"));
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface
        public String platform() {
            return "android-" + Build.VERSION.SDK_INT;
        }
    }

}
