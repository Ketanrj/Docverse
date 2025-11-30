import React, { useState } from 'react';
import { FileText, FolderOpen, Plus, Search, MoreVertical, ChevronRight } from 'lucide-react';

export default function Workspace() {
  const [selectedWorkspace, setSelectedWorkspace] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const workspaces = [
    {
      id: 1,
      name: 'TreeDocs',
      type: 'Personal',
      docs: [
        { id: 1, name: 'Meeting Notes.docs', modified: '2h ago' },
        { id: 2, name: 'Project Plan.docs', modified: '5h ago' },
        { id: 3, name: 'Daily Tasks.docs', modified: '1d ago' },
      ]
    },
    {
      id: 2,
      name: 'Docverse.docs',
      type: 'Team',
      docs: [
        { id: 4, name: 'Team Guidelines.docs', modified: '3h ago' },
        { id: 5, name: 'Sprint Planning.docs', modified: '1d ago' },
        { id: 6, name: 'Code Review.docs', modified: '2d ago' },
      ]
    },
    {
      id: 3,
      name: 'ClientWork',
      type: 'Shared',
      docs: [
        { id: 7, name: 'Proposal Draft.docs', modified: '4h ago' },
        { id: 8, name: 'Requirements.docs', modified: '6h ago' },
      ]
    }
  ];

  const allDocs = workspaces.flatMap(ws => 
    ws.docs.map(doc => ({ ...doc, workspace: ws.name, workspaceType: ws.type }))
  );

  const filteredWorkspaces = workspaces.filter(ws =>
    ws.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ws.docs.some(doc => doc.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="px-12 py-8 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <FolderOpen className="w-7 h-7 text-slate-700" />
          <h1 className="text-3xl font-normal text-slate-900">WorkSpace</h1>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-12 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search workspaces or documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-slate-400"
            />
          </div>
        </div>

        {/* Workspaces Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-normal text-slate-900">Workspaces</h2>
            <button className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50">
              <Plus className="w-4 h-4" />
              New Workspace
            </button>
          </div>

          <div className="space-y-3">
            {filteredWorkspaces.map((workspace) => (
              <div
                key={workspace.id}
                className="group border border-slate-200 rounded-lg hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <button
                  onClick={() => setSelectedWorkspace(selectedWorkspace === workspace.id ? null : workspace.id)}
                  className="w-full flex items-center justify-between px-6 py-4"
                >
                  <div className="flex items-center gap-4">
                    <FileText className="w-5 h-5 text-blue-500" />
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-medium text-slate-900">{workspace.name}</h3>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                          {workspace.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span>Last modified {workspace.docs[0].modified}</span>
                    <ChevronRight className={`w-5 h-5 transition-transform ${selectedWorkspace === workspace.id ? 'rotate-90' : ''}`} />
                  </div>
                </button>

                {/* Expandable Documents */}
                {selectedWorkspace === workspace.id && (
                  <div className="px-6 pb-4 border-t border-slate-200">
                    <div className="pt-4 space-y-2">
                      {workspace.docs.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 rounded-lg cursor-pointer group/doc"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-slate-700">{doc.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-500">Last modified {doc.modified}</span>
                            <button className="opacity-0 group-hover/doc:opacity-100 p-1 hover:bg-slate-200 rounded">
                              <MoreVertical className="w-4 h-4 text-slate-600" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recents Section */}
        <div>
          <h2 className="text-xl font-normal text-slate-900 mb-6">Recent Documents</h2>
          <div className="space-y-2">
            {allDocs.slice(0, 5).map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between px-6 py-3 border border-slate-200 rounded-lg hover:border-slate-300 hover:shadow-sm cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <FileText className="w-5 h-5 text-blue-500" />
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">{doc.name}</h3>
                    <p className="text-xs text-slate-500">{doc.workspace} · {doc.workspaceType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-500">Last modified {doc.modified}</span>
                  <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded">
                    <MoreVertical className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}