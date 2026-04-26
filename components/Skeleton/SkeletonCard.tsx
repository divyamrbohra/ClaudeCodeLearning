import Skeleton from "./Skeleton"
import styles from "./SkeletonCard.module.css"

export default function SkeletonCard() {
  return (
    <div className={styles.card}>
      <header className={styles.header}>
        <Skeleton variant="avatar" />
        <div className={styles.titleSection}>
          <Skeleton variant="title" />
          <Skeleton variant="text" />
        </div>
      </header>
      <div className={styles.content}>
        <Skeleton variant="text" />
        <Skeleton variant="text" />
        <Skeleton variant="text" width="70%" />
      </div>
    </div>
  )
}
