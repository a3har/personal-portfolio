import styles from "@/styles/Playground.module.css"

// Shared frame: a heading, one line of context, then the thing to play with
export default function Toy({ title, color, link, children, intro }) {
  return (
    <section className="w-full mb-20">
      <h3 className="mb-2 text-2xl font-bold tracking-tight text-black md:text-3xl dark:text-white">
        {title}
      </h3>
      <p className="mb-6 leading-7 text-gray-600 dark:text-gray-400">
        {intro}{" "}
        {link && (
          <a
            className="font-medium text-gray-900 underline dark:text-gray-100"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        )}
      </p>
      <div className={styles.stage} style={{ backgroundColor: color }}>
        {children}
      </div>
    </section>
  )
}
