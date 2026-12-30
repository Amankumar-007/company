import { MetadataRoute } from 'next'
import { createClient } from '@/utils/supabase/server'
import locationsData from '@/data/locations-data.json'
import { solutionsData } from '@/data/solutions'
import { industries } from '@/data/industries'
import { servicePages } from '@/data/service-pages'

const BASE_URL = 'https://www.twofloww.in'

import { projects as projectsList } from '@/data/projects'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const supabase = await createClient()
    const { data: blogs } = await supabase
      .from('blogs')
      .select('slug, updated_at')
      .eq('status', 'published')

    const blogPages = blogs?.map((blog) => ({
        url: `${BASE_URL}/blog/${blog.slug}`,
        lastModified: blog.updated_at ? new Date(blog.updated_at) : undefined,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    })) || []

    // Core national service pages (legacy service-detail?id= URLs 308 here)
    const servicePageEntries = servicePages.map((page) => ({
        url: BASE_URL + '/services/' + page.slug,
        changeFrequency: 'weekly' as const,
        priority: 0.95,
    }))

    // Case studies use clean, indexable URLs — project-detail?id= is
    // noindexed (query-param route), so it's intentionally excluded here.
    const caseStudyPages = projectsList.map((project) => ({
        url: `${BASE_URL}/case-studies/${project.slug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }))

    // One page per location × service. Legacy web-development-company-* and
    // best-*-in-* URLs 301 to these (next.config.ts), so they're not listed.
    const locationServicePages = locationsData.locations.flatMap(loc =>
        locationsData.services.map(service => ({
            url: `${BASE_URL}/${service.key}-agency-in-${loc.slug}`,
            changeFrequency: 'monthly' as const,
            priority: loc.is_home_base ? 1.0 : 0.8,
        }))
    )

    const solutionsPages = solutionsData.map((solution) => ({
        url: `${BASE_URL}/solutions/${solution.slug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }))

    const industryPages = industries.map((industry) => ({
        url: `${BASE_URL}/industries/${industry.slug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }))

    // Only real dates here: Google ignores lastmod for a whole site once it finds
    // dates that don't match actual changes.
    const blogDates = (blogs ?? []).map((b) => b.updated_at).filter(Boolean).sort()
    const latestBlogDate = blogDates.length ? new Date(blogDates[blogDates.length - 1]) : undefined

    return [
        {
            url: BASE_URL,
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/locations`,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/solutions`,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/about`,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/services`,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/reels`,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/projects`,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/case-studies`,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/industries`,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/contact`,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/blog`,
            lastModified: latestBlogDate,
            changeFrequency: 'daily',
            priority: 0.9,
        },
        ...blogPages,
        ...servicePageEntries,
        ...caseStudyPages,
        ...locationServicePages,
        ...solutionsPages,
        ...industryPages,
    ]
}
