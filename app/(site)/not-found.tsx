import Link from "next/link";
export default function NotFound() {
  return (<div className="wrap page" style={{ textAlign: "center" }}><h1 className="h1">Lost in the shadows</h1><p className="kicker">That page does not exist.</p><div className="actions"><Link className="btn primary" href="/">Return home</Link></div></div>);
}
