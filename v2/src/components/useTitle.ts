import { useEffect } from 'react'

// Sets the browser tab title for a page, in the site's "Page name · RK" form.
export function useTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
