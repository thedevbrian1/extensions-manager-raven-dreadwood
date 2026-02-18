import { Welcome } from "../welcome/welcome";

export function meta() {
  return [
    { title: "Browser Extensions" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  let extensions = [
    {
      icon: "/logo-devlens.svg",
      title: "DevLens",
      description:
        "Quickly inspect page layouts and visualize element boundaries",
    },
    {
      icon: "/logo-style-spy.svg",
      title: "StyleSpy",
      description: "Instantly analyzw and copy CSS from any webpage element",
    },
    {
      icon: "/logo-speed-boost.svg",
      title: "SpeedBoost",
      description:
        "Optimizes browser resource usage to accelerate page loading",
    },
    {
      icon: "/logo-json-wizard.svg",
      title: "JSONWizard",
      description:
        "Formats, validates, and prettifies JSON responses in-browser",
    },
    {
      icon: "/logo-tab-master-pro.svg",
      title: "TabMasterPro",
      description: "Organizes browser tabs into groups and sessions",
    },
    {
      icon: "/logo-viewport-buddy.svg",
      title: "ViewportBuddy",
      description:
        "Simulates various screen resolutions directly within the browser",
    },
    {
      icon: "/logo-markup-notes.svg",
      title: "MarkupNotes",
      description:
        "Enables annotation and notes directly onto webpages for collborative debugging",
    },
    {
      icon: "/logo-grid-guides.svg",
      title: "GridGuides",
      description:
        "Overlay customizable grids and alignment lines on any webpage",
    },
    {
      icon: "/logo-palette-picker.svg",
      title: "PalettePicker",
      description: "Instantly extracts color palettes from any webpage",
    },
    {
      icon: "/logo-link-checker.svg",
      title: "LinkChecker",
      description: "Scans and highlights broken links on any webpage",
    },
    {
      icon: "/logo-dom-snapshot.svg",
      title: "DomSnapshot",
      description: "Capture and export DOM structures quickly",
    },
    {
      icon: "/logo-console-plus.svg",
      title: "ConsolePlus",
      description:
        "Enhanced developer console with advanced filtering and logging",
    },
  ];
  return (
    <main className="max-w-6xl mx-auto ">
      <div className="bg-slate-800 flex justify-between items-center p-4">
        <img src="/logo.svg" alt="Dev Lens logo" />
        <button className="bg-slate-600 p-3 rounded-lg">
          <img src="/icon-sun.svg" alt="Sun icon" />
        </button>
      </div>

      <div className="flex justify-between items-center mt-16">
        <h1 className="font-bold text-4xl">Extensions list</h1>

        <div className="flex gap-4">
          <Button text="All" />
          <Button text="Active" />
          <Button text="Inactive" />
        </div>
      </div>

      {/* Extensions */}
      <div className="grid grid-cols-3 gap-4 mt-8">
        {extensions.map((extension, index) => (
          <Card
            key={index}
            icon={extension.icon}
            title={extension.title}
            description={extension.description}
          />
        ))}
      </div>
    </main>
  );
}

function Button({ text }) {
  return (
    <button className="bg-slate-600 hover:bg-red-400 px-4 py-2 rounded-2xl text-white">
      {text}
    </button>
  );
}

function Card({ icon, title, description }) {
  return (
    <div className="bg-slate-800 rounded-lg border border-slate-400 p-4">
      <div className="flex items-start gap-4">
        <div className=" aspect-square">
          <img src={icon} alt="" className=" w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="font-semibold text-xl">{title}</h2>
          <p className="mt-2">{description}</p>
        </div>
      </div>

      <div className="flex justify-between items-center mt-8">
        <Button text="Delete" />
        {/* TODO: Toggle btn */}
        <button>Toggle</button>
      </div>
    </div>
  );
}
