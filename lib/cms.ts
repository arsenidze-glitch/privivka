import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
export const cms = createCms({ config })
export const published = async () => (await cms.getEntries('blog')).filter(p=>p.data.status==='published')
