import type { ReactElement } from "react"
import { Table } from "@chocorot/lcdesign"

const players = [
  { name: "Steve", ping: 21, time: "2h" },
  { name: "Alex", ping: 44, time: "35m" },
  { name: "Choco", ping: 9, time: "6h" },
]

export default function TableExample(): ReactElement {
  return (
    <Table>
      <thead>
        <tr>
          <th>Player</th>
          <th>Ping</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        {players.map((player) => (
          <tr key={player.name}>
            <td>{player.name}</td>
            <td>{player.ping}</td>
            <td>{player.time}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
