import { Root } from 'postcss'
import * as postcss from 'postcss'

export default postcss.plugin('trim', () => (css: Root) => {
  if (css.nodes && css.nodes.length) css.nodes[0].raws.before = ''
  else css.raws.after = ''

  css.walk(({ type, raws }) => {
    if (type === 'rule' || type === 'atrule') {
      if (raws.before) raws.before = '\n'
      if (raws.after) raws.after = '\n'
    }
  })
})
