import JsonLd from "./components/JsonLd.jsx";
import Editorial from "./Editorial.jsx";

export default function App() {
  return <>
    <JsonLd />
    <a className="skip-link" href="#top">Skip to content</a>
    <Editorial />
  </>;
}
