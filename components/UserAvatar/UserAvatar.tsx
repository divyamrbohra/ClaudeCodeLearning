import styles from "./UserAvatar.module.css"

interface UserAvatarProps {
  name: string
}

export default function UserAvatar({ name }: UserAvatarProps) {
  const getInitials = () => {
    if (!name) return ""

    // Check if name is PascalCase (has multiple uppercase letters)
    const uppercaseLetters = name.match(/[A-Z]/g)

    if (uppercaseLetters && uppercaseLetters.length >= 2) {
      // PascalCase: use first 2 uppercase letters
      return uppercaseLetters.slice(0, 2).join("")
    }

    // Single word: use first letter
    return name.charAt(0).toUpperCase()
  }

  return (
    <div className={styles.avatar}>
      {getInitials()}
    </div>
  )
}
