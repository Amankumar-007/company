const BASE_URL = 'https://www.twofloww.in'

/** Breadcrumb and item list JSON-LD for a page that lists other pages. */
export function listPageSchema(name: string, path: string, items: { name: string; path: string }[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name, item: BASE_URL + path },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name,
      itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, url: BASE_URL + item.path })),
    },
  ]
}
