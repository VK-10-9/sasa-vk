import { ImageResponse } from "next/og"
import { profile } from "@/lib/content"

export const alt = "Vishwanath Koliwad, Founder and CEO of SASA Engineers"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#060A17",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 30, color: "#c1cdde" }}>{`${profile.jobTitle}, ${profile.company}`}</div>
        <div style={{ fontSize: 120, lineHeight: 1.1, marginTop: 24 }}>{profile.firstName}</div>
        <div style={{ fontSize: 120, lineHeight: 1.1, color: "#e21c2e" }}>{profile.lastName}</div>
        <div style={{ fontSize: 34, color: "#c1cdde", marginTop: 40 }}>Structural calculators that show their working</div>
      </div>
    ),
    size,
  )
}
