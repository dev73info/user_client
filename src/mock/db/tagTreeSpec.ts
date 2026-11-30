/** mock 标签树的规格类型与紧凑构造器；生产数据分别放在相邻文件里。 */

export type TagItemSpec = {
  id: number
  name: string
  alias: string
}

export type TagGroupSpec = {
  id: number
  name: string
  alias: string
  sort: number
  children?: TagGroupSpec[]
  tags?: TagItemSpec[]
}

/** 紧凑写法：`id|名称|别名;id|名称|别名`。名称与别名里没有 `;` / `|`。 */
export function tagItems(raw: string): TagItemSpec[] {
  return raw.split(';').map((chunk) => {
    const [id, name, alias] = chunk.split('|')
    const parsedId = Number(id)
    if (!Number.isInteger(parsedId) || !name || !alias) {
      throw new Error(`标签规格不合法：${chunk}`)
    }
    return { id: parsedId, name, alias }
  })
}

export function tagGroup(
  id: number,
  name: string,
  alias: string,
  sort: number,
  children: TagGroupSpec[] = [],
  tags: TagItemSpec[] = [],
): TagGroupSpec {
  return { id, name, alias, sort, children, tags }
}
