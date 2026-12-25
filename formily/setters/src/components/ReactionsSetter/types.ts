export interface IDependency {
  source?: string
  property?: string
  name?: string
  type?: string
}

export interface IReaction {
  dependencies?:
    | Array<string | IDependency>
    | {
        [key: string]: string
      }
  fulfill?: {
    state?: {
      [key: string]: string
    }
    schema?: {
      [key: string]: string
    }
  }
}
