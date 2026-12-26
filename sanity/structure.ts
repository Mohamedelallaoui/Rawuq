import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('محتوى راووق')
    .items([
      S.documentTypeListItem('post').title('المقالات'),
      S.documentTypeListItem('category').title('التصنيفات'),
      S.documentTypeListItem('author').title('الكُتّاب'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && !['post', 'category', 'author'].includes(item.getId()!),
      ),
    ])
