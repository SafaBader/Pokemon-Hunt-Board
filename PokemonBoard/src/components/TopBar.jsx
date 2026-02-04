import { BIOMES } from "../utils/biomeMap.js";

export default function TopBar({
  trainerName,
  setTrainerName,
  biome,
  setBiome,
  capturedCount,
}) {
  return (
    <header className="topbar">
      <div className="topbarLeft">
        <div className="brandRow">
          <span className="brandIcon">🧬</span>
          <h1 className="brandTitle">Creature Radar</h1>
        </div>
        <p className="brandSub">Pick a biome → scan → capture → compare</p>
      </div>

      <div className="topbarRight">
        <div className="field">
          <label className="fieldLabel">Trainer</label>
          <input
            className="fieldControl"
            value={trainerName}
            onChange={(e) => setTrainerName(e.target.value)}
            placeholder="Your name..."
          />
        </div>

        <div className="field">
          <label className="fieldLabel">Biome</label>
          <select
            className="fieldControl fieldControlSelect"
            value={biome}
            onChange={(e) => setBiome(e.target.value)}
            aria-label="Biome"
          >
            {BIOMES.map((b) => (
              <option key={b.key} value={b.key}>
                {b.label}
              </option>
            ))}
          </select>
        </div>

        <div className="capturedPill">
          <span className="capturedText">Captured:</span>
          <span className="capturedNum">{capturedCount}</span>
        </div>
      </div>
    </header>
  );
}
