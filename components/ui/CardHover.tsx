'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardHoverProps {
  children: React.ReactNode
  className?: string
}

export default function CardHover({ children, className }: CardHoverProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        'rounded-card border border-border shadow-card bg-white p-8',
        className
      )}
      style={{
        transition: 'box-shadow 0.2s ease',
      }}
      whileHover-shadow="shadow-card-hover"
    >
      {children}
    </motion.div>
  )
}
