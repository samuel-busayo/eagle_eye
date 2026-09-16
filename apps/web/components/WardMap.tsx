'use client';
import { useEffect, useRef } from 'react';
import { DashboardLevel } from '@/lib/api';

interface Props {
  wards: any;
  onDrillDown: (level: DashboardLevel, id: string, name: string) => void;
}

// Synthetic approximate centroids for the 5 Abia LGAs
const LGA_CENTROIDS: Record<string, [number, number]> = {
  lga_arochukwu: [5.37, 7.903],
  lga_bende: [5.528, 7.632],
  lga_isuikwuato: [5.617, 7.484],
  lga_ohafia: [5.614, 7.82],
  lga_umunneochi: [5.739, 7.541],
};

// Rough bounding box offsets so wards spread around their LGA centroid
function wardPosition(lgaId: string, index: number, total: number): [number, number] {
  const base = LGA_CENTROIDS[lgaId] ?? [5.5, 7.7];
  const angle = (index / total) * 2 * Math.PI;
  const radius = 0.07 + (index % 3) * 0.02;
  return [base[0] + radius * Math.cos(angle), base[1] + radius * Math.sin(angle)];
}

export default function WardMap({ wards, onDrillDown }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) return;

    // Lazy-load Leaflet (SSR-safe)
    import('leaflet').then((L) => {
      // Fix default icon paths
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      // Only create map once
      if (!leafletRef.current) {
        const map = L.map(mapRef.current!, {
          center: [5.55, 7.7],
          zoom: 10,
          zoomControl: true,
          attributionControl: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap',
          maxZoom: 18,
        }).addTo(map);

        leafletRef.current = map;
      }

      // Clear old markers
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      if (!wards?.wards?.length) return;

      // Group wards by LGA for offset calculation
      const byLga = new Map<string, any[]>();
      wards.wards.forEach((row: any) => {
        const lgaId = row.ward.lga_id;
        if (!byLga.has(lgaId)) byLga.set(lgaId, []);
        byLga.get(lgaId)!.push(row);
      });

      wards.wards.forEach((row: any) => {
        const lgaGroup = byLga.get(row.ward.lga_id) ?? [];
        const idx = lgaGroup.indexOf(row);
        const [lat, lng] = wardPosition(row.ward.lga_id, idx, lgaGroup.length);

        const color = row.leadingParty?.color_hex ?? '#6b7faa';
        const pct = row.reportingPct;
        const size = 10 + Math.floor(pct / 20) * 3; // size = f(reporting%)

        // Custom circular SVG marker
        const svgIcon = L.divIcon({
          className: '',
          iconSize: [size + 8, size + 8],
          iconAnchor: [(size + 8) / 2, (size + 8) / 2],
          html: `
            <div style="
              width:${size + 8}px; height:${size + 8}px;
              display:flex; align-items:center; justify-content:center;
              cursor:pointer;
            ">
              <div style="
                width:${size}px; height:${size}px; border-radius:50%;
                background:${color};
                border:2px solid rgba(255,255,255,0.3);
                box-shadow: 0 0 0 3px ${color}33, 0 2px 6px rgba(0,0,0,0.4);
                opacity:${0.4 + (pct / 100) * 0.6};
                transition: all 0.3s ease;
              "></div>
            </div>
          `,
        });

        const popupContent = `
          <div style="font-family:Inter,sans-serif;padding:12px 14px;min-width:180px;line-height:1.4">
            <div style="font-weight:800;font-size:13px;margin-bottom:4px;color:#F1F5FB">${row.ward.name}</div>
            <div style="color:#8A9BB8;font-size:11px;margin-bottom:8px">${row.lga?.name ?? ''}</div>
            ${row.leadingParty ? `<div style="color:${color};font-weight:700;font-size:12px;margin-bottom:4px">▲ ${row.leadingParty.short_code} leads</div>` : ''}
            ${row.margin > 0 ? `<div style="font-size:11px;color:#CBD5E1;margin-bottom:2px">Margin: +${row.margin.toLocaleString()}</div>` : ''}
            <div style="font-size:11px;color:#CBD5E1;margin-bottom:6px">${pct}% reporting</div>
            <div style="font-size:9.5px;font-weight:700;color:#F5B72B;text-transform:uppercase;letter-spacing:0.08em;background:rgba(245,183,43,0.1);padding:3px 8px;border-radius:4px;display:inline-block">${row.ward.baseline_classification}</div>
          </div>
        `;

        const marker = L.marker([lat, lng], { icon: svgIcon })
          .addTo(leafletRef.current!)
          .bindPopup(popupContent, { maxWidth: 200 });

        marker.on('click', () => {
          onDrillDown('ward', row.ward.id, row.ward.name);
        });

        markersRef.current.push(marker);
      });
    });
  }, [wards, onDrillDown]);

  // Add Leaflet CSS once
  useEffect(() => {
    if (typeof document !== 'undefined' && !document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div
      ref={mapRef}
      style={{
        height: 360,
        borderRadius: 12,
        overflow: 'hidden',
        background: 'var(--color-bg)',
      }}
    />
  );
}
