import Link from 'next/link'
import { Category } from '@/lib/types'
import * as Icons from 'lucide-react'

interface CategoryGridProps {
  categories: Category[]
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
      {categories.map((category, idx) => {
        const IconComponent = Icons[category.icon as keyof typeof Icons] as any

        return (
          <Link
            key={category.slug}
            href={`/${category.slug}`}
            className="group relative bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all overflow-hidden animate-scale-in"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {/* Background pattern */}
            <div
              className="absolute inset-0 opacity-5 transition-opacity group-hover:opacity-10"
              style={{
                backgroundColor: category.color,
              }}
            />

            {/* Icon */}
            <div
              className="w-16 h-16 rounded-lg flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform"
              style={{ backgroundColor: category.color }}
            >
              {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold mb-2 group-hover:text-finance-primary transition-colors">
              {category.name}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {category.description}
            </p>

            {/* Hover arrow */}
            <div className="absolute bottom-4 right-4 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
              <Icons.ArrowRight
                className="w-6 h-6"
                style={{ color: category.color }}
              />
            </div>
          </Link>
        )
      })}
    </div>
  )
}
