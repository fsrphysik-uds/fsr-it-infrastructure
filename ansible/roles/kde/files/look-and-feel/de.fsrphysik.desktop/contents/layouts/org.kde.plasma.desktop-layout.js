// Standard-Layout für neue Benutzer. Alles, was dieses Paket nicht enthält
// (Farben, Sperrbildschirm, Splash, ...), kommt automatisch von Breeze.

var panel = new Panel;
panel.location = "bottom";
panel.height = 44;
panel.floating = true;
panel.alignment = "center";
panel.hiding = "dodgewindows";
panel.lengthMode = "fit";

// Fester Abstand zwischen den Bereichen der Leiste
function addGap(panel) {
    var spacer = panel.addWidget("org.kde.plasma.panelspacer");
    spacer.currentConfigGroup = ["General"];
    spacer.writeConfig("expanding", false);
    spacer.writeConfig("length", 16);
}

panel.addWidget("org.kde.plasma.kickoff");
addGap(panel);
// Angeheftete Programme: Plasma-Standard ohne Systemeinstellungen und Discover
var tasks = panel.addWidget("org.kde.plasma.icontasks");
tasks.currentConfigGroup = ["General"];
tasks.writeConfig("launchers", ["preferred://filemanager", "preferred://browser"]);
addGap(panel);
panel.addWidget("org.kde.plasma.systemtray");
panel.addWidget("org.kde.plasma.digitalclock");

desktopsForActivity(currentActivity()).forEach(function (desktop) {
    desktop.wallpaperPlugin = "org.kde.image";
    desktop.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    desktop.writeConfig("Image", "file:///usr/local/share/wallpapers/FSR/");
});
