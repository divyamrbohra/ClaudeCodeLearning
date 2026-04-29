// preview page for newly created UI components

import Skeleton, { SkeletonCard } from "@/components/Skeleton"
import UserAvatar from "@/components/UserAvatar"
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

      <section className={styles.section}>
        <h3>UserAvatar</h3>
        <div className={styles.grid}>
          <div className={styles.avatarDemo}>
            <UserAvatar name="John" />
            <span>John → J</span>
          </div>
          <div className={styles.avatarDemo}>
            <UserAvatar name="alice" />
            <span>alice → A</span>
          </div>
          <div className={styles.avatarDemo}>
            <UserAvatar name="JohnDoe" />
            <span>JohnDoe → JD</span>
          </div>
          <div className={styles.avatarDemo}>
            <UserAvatar name="MaryJane" />
            <span>MaryJane → MJ</span>
          </div>
        </div>
      </section>
    </div>
  )
}
