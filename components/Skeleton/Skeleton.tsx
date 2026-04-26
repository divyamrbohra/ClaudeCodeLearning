import styles from "./Skeleton.module.css"

export interface SkeletonProps {
  variant?: "card" | "avatar" | "text" | "title" | "thumbnail"
  className?: string
  width?: string
  height?: string
}

export default function Skeleton({
  variant = "text",
  className = "",
  width,
  height,
}: SkeletonProps) {
  const baseClasses = `${styles.skeleton} ${styles[variant]} ${className}`.trim()

  const style: React.CSSProperties = {}
  if (width) style.width = width
  if (height) style.height = height

  return <div className={baseClasses} style={style} />
}
