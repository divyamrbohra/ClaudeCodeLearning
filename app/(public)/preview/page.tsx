// preview page for newly created UI components

import Skeleton, { SkeletonCard } from "@/components/Skeleton"
import styles from "./PreviewPage.module.css"

export default function PreviewPage() {
  return (
    <div className="page-content">
      <h2>Skeleton Preview</h2>

      <section className={styles.section}>
        <h3>SkeletonCard</h3>
        <div className={styles.grid}>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </section>

      <section className={styles.section}>
        <h3>Individual Variants</h3>
        <div className={styles.variants}>
          <div>
            <Skeleton variant="avatar" />
            <span>avatar</span>
          </div>
          <div>
            <Skeleton variant="title" />
            <span>title</span>
          </div>
          <div>
            <Skeleton variant="text" />
            <span>text</span>
          </div>
          <div>
            <Skeleton variant="thumbnail" />
            <span>thumbnail</span>
          </div>
        </div>
      </section>
    </div>
  )
}
