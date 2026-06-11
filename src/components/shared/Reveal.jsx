const directionClasses = {
  left: 'motion-slide-left',
  right: 'motion-slide-right',
  up: 'motion-slide-up',
  zoom: 'motion-zoom',
}

export function Reveal({
  as: Element = 'div',
  children,
  className = '',
  delay = 0,
  direction = 'up',
  ...props
}) {
  const animationClass = directionClasses[direction] || directionClasses.up

  return (
    <Element
      className={`${animationClass} ${className}`.trim()}
      style={{ animationDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Element>
  )
}
