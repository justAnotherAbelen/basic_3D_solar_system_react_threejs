// Shared shape for every planet entry shown in the panel.
// Why: guarantees all entries expose the same fields used by the UI.
type PlanetInfo = {
    title: string;
    description: string;
    distanceFromSun: string;
    diameter: string;
    dayLength: string;
};

// Public API for this component.
// `planet` can be null when no object is selected yet.
// `onClose` lets parent components control panel visibility/state.
type InfoPanelProps = {
    planet: string | null;
    onClose: () => void;
};

// A lookup table from planet key -> panel data.
// `Record<string, PlanetInfo>` enforces that every value follows PlanetInfo.
const planetInfo: Record<string, PlanetInfo> = {
    mercury: {
        title: "Mercury",
        description: "The smallest planet and closest to the Sun.",
        distanceFromSun: "57.9 million km",
        diameter: "4,879 km",
        dayLength: "58.6 Earth days",
    },
    venus_surface: {
        title: "Venus",
        description: "A hot rocky world with a dense, toxic atmosphere.",
        distanceFromSun: "108.2 million km",
        diameter: "12,104 km",
        dayLength: "243 Earth days",
    },
    earth_daymap: {
        title: "Earth",
        description: "Our home planet and the only known world with life.",
        distanceFromSun: "149.6 million km",
        diameter: "12,742 km",
        dayLength: "24 hours",
    },
    mars: {
        title: "Mars",
        description: "The red planet with giant volcanoes and deep canyons.",
        distanceFromSun: "227.9 million km",
        diameter: "6,779 km",
        dayLength: "24.6 hours",
    },
    jupiter: {
        title: "Jupiter",
        description: "The largest planet, known for its Great Red Spot storm.",
        distanceFromSun: "778.5 million km",
        diameter: "139,820 km",
        dayLength: "9.9 hours",
    },
    saturn: {
        title: "Saturn",
        description: "A gas giant famous for its bright rings.",
        distanceFromSun: "1.43 billion km",
        diameter: "116,460 km",
        dayLength: "10.7 hours",
    },
    uranus: {
        title: "Uranus",
        description: "An icy giant that rotates on its side.",
        distanceFromSun: "2.87 billion km",
        diameter: "50,724 km",
        dayLength: "17.2 hours",
    },
    neptune: {
        title: "Neptune",
        description: "An icy giant with very strong winds.",
        distanceFromSun: "4.5 billion km",
        diameter: "49,244 km",
        dayLength: "16.1 hours",
    },
};

const InfoPanel = ({ planet, onClose }: InfoPanelProps) => {
    // Render nothing when there is no selected planet.
    if (!planet) {
        return null;
    }

    // Read selected planet details from the lookup table.
    // Fallback keeps UI stable for unknown keys.
    // `satisfies PlanetInfo` ensures fallback object still matches the required shape.
    const selectedPlanet = planetInfo[planet] ??
        ({
            title: planet,
            description: "No details available yet for this object.",
            distanceFromSun: "-",
            diameter: "-",
            dayLength: "-",
        } satisfies PlanetInfo);

    return (
        <div
            style={{
                position: "absolute",
                bottom: 30,
                left: 30,
                padding: "15px 20px",
                backgroundColor: "rgba(0,0,0,0.72)",
                color: "white",
                borderRadius: "10px",
                maxWidth: "320px",
                fontSize: "14px",
                lineHeight: "1.5",
                zIndex: 200,
                border: "1px solid rgba(255,255,255,0.15)",
            }}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <h2 style={{ margin: 0, color: "#ffcc00", fontSize: "20px" }}>{selectedPlanet.title}</h2>
                <button
                    // Delegate close behavior to parent state in App.
                    onClick={onClose}
                    style={{
                        background: "transparent",
                        color: "white",
                        border: "1px solid rgba(255,255,255,0.3)",
                        borderRadius: "6px",
                        cursor: "pointer",
                        padding: "2px 8px",
                    }}
                >
                    x
                </button>
            </div>
            <p style={{ margin: "0 0 8px 0" }}>{selectedPlanet.description}</p>
            <p style={{ margin: "0 0 2px 0" }}><strong>Distance:</strong> {selectedPlanet.distanceFromSun}</p>
            <p style={{ margin: "0 0 2px 0" }}><strong>Diameter:</strong> {selectedPlanet.diameter}</p>
            <p style={{ margin: 0 }}><strong>Day length:</strong> {selectedPlanet.dayLength}</p>
        </div>
    );
};

export default InfoPanel;
