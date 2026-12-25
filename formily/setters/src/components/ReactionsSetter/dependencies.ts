import { IDependency, IReaction } from './types'

// Formily also accepts a dependency as a plain path, which `$deps` exposes by position:
// `['a']` is read as `$deps[0]`. The dependencies table edits objects only, so such a path
// is shown as a row named by its position, and saved back as a path unless it was changed.
// `$deps` is an array, so `{ source: 'a', name: '0' }` means the same as the path.
const isPosition = (name: unknown) => /^(0|[1-9]\d*)$/.test(String(name))

const mapDependencies = (
  reaction: IReaction,
  mapper: (item: string | IDependency, position: number) => string | IDependency
): IReaction => {
  if (!Array.isArray(reaction?.dependencies)) return reaction
  // Follows the length of `$deps`: paths are pushed, objects are assigned by name
  let length = 0
  return {
    ...reaction,
    dependencies: reaction.dependencies.map((item) => {
      const position = length
      if (typeof item === 'string') {
        length++
      } else if (isPosition(item?.name)) {
        length = Math.max(length, Number(item.name) + 1)
      }
      return mapper(item, position)
    }),
  }
}

export const toEditableReaction = (reaction: IReaction) =>
  mapDependencies(reaction, (item, position) =>
    typeof item === 'string'
      ? { source: item, property: 'value', name: String(position) }
      : item
  )

export const fromEditableReaction = (reaction: IReaction) =>
  mapDependencies(reaction, (item, position) =>
    typeof item !== 'string' &&
    item?.source &&
    item.name === String(position) &&
    (!item.property || item.property === 'value')
      ? item.source
      : item
  )
