export function persistPlugin({ store, options }) {
  if (!options.persist) return
  
  const storageKey = `blog-${store.$id}`
  
  // Load from localStorage
  const savedState = localStorage.getItem(storageKey)
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState)
      
      if (options.persist.paths) {
        const stateToPatch = {}
        options.persist.paths.forEach(path => {
          if (parsed[path] !== undefined) {
            stateToPatch[path] = parsed[path]
          }
        })
        store.$patch(stateToPatch)
      } else {
        store.$patch(parsed)
      }
    } catch (error) {
      console.error(`Failed to restore ${store.$id}:`, error)
    }
  }
  
  // Save on state change
  store.$subscribe((mutation, state) => {
    try {
      let dataToSave = state
      
      if (options.persist.paths) {
        dataToSave = {}
        options.persist.paths.forEach(path => {
          if (state[path] !== undefined) {
            dataToSave[path] = state[path]
          }
        })
      }
      
      localStorage.setItem(storageKey, JSON.stringify(dataToSave))
    } catch (error) {
      console.error(`Failed to persist ${store.$id}:`, error)
    }
  })
}