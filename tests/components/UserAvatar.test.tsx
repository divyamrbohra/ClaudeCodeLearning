import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import UserAvatar from "@/components/UserAvatar"

describe("UserAvatar", () => {
  it("renders successfully", () => {
    render(<UserAvatar name="John" />)
    expect(screen.getByText("J")).toBeInTheDocument()
  })

  it("displays first letter for single word names", () => {
    render(<UserAvatar name="alice" />)
    expect(screen.getByText("A")).toBeInTheDocument()
  })

  it("displays first two uppercase letters for PascalCase names", () => {
    render(<UserAvatar name="JohnDoe" />)
    expect(screen.getByText("JD")).toBeInTheDocument()
  })
})
