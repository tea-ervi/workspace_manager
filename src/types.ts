export interface WebGroup {
  browser: string;
  urls: string[];
}

export interface Workspace {
  id?: string;
  name: string;
  apps: string[];
  webs: WebGroup[];
}

export interface ConfigData {
  workspaces: Workspace[];
}



export interface TaskItem {
  id: string;
  name: string;
  description: string;
  status: boolean;
  created_at: string;
  due_date?: string;
  parent_id?: string
}

export interface TaskList {
  id:string;
  title: string;
  workspace_id?: string;
  taskitems: TaskItem[];
}

export interface TasksConfig {
  tasklists: TaskList[];
}
