package com.ogulcan.yorungekacisi;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Kendi yazdığımız eklentiler super.onCreate'ten ÖNCE kaydedilmeli
        registerPlugin(SkorTablosuPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
