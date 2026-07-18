"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Attraction } from "../types/attraction.types";
import { typeMeta } from "../types/attraction.types";

/**
 * Builds a custom teardrop marker with the attraction's emoji inside, so the
 * map reads at a glance (beach vs temple vs waterfall) without a legend.
 */
function markerIcon(emoji: string) {
  return L.divIcon({
    className: "",
    html: `
      <div style="
        display:flex;align-items:center;justify-content:center;
        width:34px;height:34px;border-radius:50% 50% 50% 0;
        background:#0F766E;transform:rotate(-45deg);
        box-shadow:0 3px 10px rgba(0,0,0,.3);border:2px solid #fff;">
        <span style="transform:rotate(45deg);font-size:15px;line-height:1;">${emoji}</span>
      </div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -34],
  });
}

export function AttractionMap({
  attractions,
  onSelect,
}: {
  attractions: Attraction[];
  onSelect?: (a: Attraction) => void;
}) {
  return (
    <MapContainer
      center={[7.8731, 80.7718]} // centre of Sri Lanka
      zoom={8}
      scrollWheelZoom
      className="h-full w-full rounded-2xl"
      style={{ background: "#e8f0ef" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {attractions.map((a) => {
        const meta = typeMeta(a.type);
        return (
          <Marker
            key={a.id}
            position={[a.latitude, a.longitude]}
            icon={markerIcon(meta.emoji)}
            eventHandlers={{ click: () => onSelect?.(a) }}
          >
            <Popup>
              <div style={{ minWidth: "200px" }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "15px" }}>
                  {a.name}
                </p>
                <p
                  style={{
                    margin: "2px 0 6px",
                    fontSize: "12px",
                    color: "#666",
                  }}
                >
                  {meta.label} · {a.region}
                </p>
                {a.description && (
                  <p style={{ margin: "0 0 8px", fontSize: "13px" }}>
                    {a.description}
                  </p>
                )}
                <div style={{ fontSize: "12px", color: "#444" }}>
                  {a.rating != null && <span>⭐ {a.rating} </span>}
                  {a.entryFee != null && (
                    <span>
                      · {a.entryFee > 0 ? `$${a.entryFee}` : "Free"}{" "}
                    </span>
                  )}
                  {a.bestTime && <span>· {a.bestTime}</span>}
                </div>
                {a.tip && (
                  <p
                    style={{
                      margin: "8px 0 0",
                      fontSize: "12px",
                      background: "#FEF3C7",
                      padding: "6px 8px",
                      borderRadius: "8px",
                    }}
                  >
                    💡 {a.tip}
                  </p>
                )}
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}