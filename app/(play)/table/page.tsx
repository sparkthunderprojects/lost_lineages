import "../../table.css";
import { TableGame } from "@/components/TableGame";
export const metadata = { title: "The table", description: "Play Lost Lineages in your browser. Pass and play for 1 to 6 players.", alternates: { canonical: "/table" } };
export default function TablePage() { return <TableGame />; }
