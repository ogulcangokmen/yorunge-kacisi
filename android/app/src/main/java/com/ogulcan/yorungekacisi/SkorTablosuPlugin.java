package com.ogulcan.yorungekacisi;

import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.games.PlayGames;
import com.google.android.gms.games.PlayGamesSdk;

/**
 * Google Play Games skor tablosu köprüsü.
 * JavaScript tarafından: Capacitor.registerPlugin('SkorTablosu')
 *   durum()                         -> { etkin, girisYapildi }
 *   girisYap()                      -> { girisYapildi }
 *   skorGonder({ tablo, skor })     tablo: "sonsuz" | "bolum"
 *   tabloyuGoster({ tablo })
 */
@CapacitorPlugin(name = "SkorTablosu")
public class SkorTablosuPlugin extends Plugin {

    private static final int TABLO_ISTEK = 9004;

    /** games-ids.xml içine gerçek kimlik girilmediyse Play Games kapalı kalır. */
    private boolean etkin() {
        String id = getContext().getString(R.string.game_services_project_id);
        return id != null && !id.isEmpty() && !id.equals("0");
    }

    private String tabloId(String ad) {
        int res = getContext().getResources().getIdentifier("leaderboard_" + ad, "string", getContext().getPackageName());
        return res == 0 ? null : getContext().getString(res);
    }

    @Override
    public void load() {
        if (etkin()) PlayGamesSdk.initialize(getContext());
    }

    @PluginMethod
    public void durum(PluginCall call) {
        JSObject sonuc = new JSObject();
        sonuc.put("etkin", etkin());
        if (!etkin()) { sonuc.put("girisYapildi", false); call.resolve(sonuc); return; }
        PlayGames.getGamesSignInClient(getActivity()).isAuthenticated().addOnCompleteListener(t -> {
            sonuc.put("girisYapildi", t.isSuccessful() && t.getResult().isAuthenticated());
            call.resolve(sonuc);
        });
    }

    @PluginMethod
    public void girisYap(PluginCall call) {
        if (!etkin()) { call.reject("Play Games yapılandırılmadı"); return; }
        PlayGames.getGamesSignInClient(getActivity()).signIn().addOnCompleteListener(t -> {
            JSObject sonuc = new JSObject();
            sonuc.put("girisYapildi", t.isSuccessful() && t.getResult().isAuthenticated());
            call.resolve(sonuc);
        });
    }

    @PluginMethod
    public void skorGonder(PluginCall call) {
        String id = tabloId(call.getString("tablo", "sonsuz"));
        if (!etkin() || id == null) { call.resolve(); return; }
        PlayGames.getLeaderboardsClient(getActivity()).submitScore(id, call.getInt("skor", 0));
        call.resolve();
    }

    @PluginMethod
    public void tabloyuGoster(PluginCall call) {
        String id = tabloId(call.getString("tablo", "sonsuz"));
        if (!etkin() || id == null) { call.reject("Play Games yapılandırılmadı"); return; }
        PlayGames.getLeaderboardsClient(getActivity()).getLeaderboardIntent(id)
            .addOnSuccessListener(intent -> { getActivity().startActivityForResult(intent, TABLO_ISTEK); call.resolve(); })
            .addOnFailureListener(e -> call.reject(e.getMessage()));
    }
}
