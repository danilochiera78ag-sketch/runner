import { Capacitor, registerPlugin } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";

const BackgroundGeolocation = registerPlugin("BackgroundGeolocation");

if (Capacitor.isNativePlatform()) {
  window.DEVELOPEX_NATIVE_GPS = {
    isNative: true,
    async startWatcher(options, listener) {
      if (Capacitor.getPlatform() === "android") {
        let permission = await LocalNotifications.checkPermissions();
        if (permission.display !== "granted") {
          permission = await LocalNotifications.requestPermissions();
        }
        if (permission.display !== "granted") {
          throw Object.assign(new Error("Background tracking notification permission was denied."), {
            code: "NOT_AUTHORIZED"
          });
        }
      }

      return BackgroundGeolocation.addWatcher(options, (location, error) => {
        if (error) {
          listener(null, {
            code: error.code === "NOT_AUTHORIZED" ? 1 : 2,
            message: error.message
          });
          return;
        }
        if (!location) return;

        listener({
          coords: {
            latitude: location.latitude,
            longitude: location.longitude,
            accuracy: location.accuracy,
            altitude: location.altitude,
            altitudeAccuracy: location.altitudeAccuracy,
            heading: location.bearing,
            speed: location.speed
          },
          timestamp: location.time
        });
      });
    },
    stopWatcher(id) {
      return BackgroundGeolocation.removeWatcher({ id });
    }
  };
}
