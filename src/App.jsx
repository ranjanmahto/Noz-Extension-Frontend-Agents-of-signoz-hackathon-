import { useEffect, useState } from "react";

import api from "./services/api";

import Header from "./components/Header";
import ConnectionStatus from "./components/ConnectionStatus";
import ServiceList from "./components/ServiceList";
import RepositoryList from "./components/RepositoryList";
import MappingCard from "./components/MappingCard";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [loading, setLoading] = useState(true);

  const [workspace, setWorkspace] = useState({
    workspaceReady: false,
    githubConnected: false,
    signozConnected: false,
    mappingDone: false,
    repositories: [],
    services: [],
  });

  useEffect(() => {
    loadWorkspace();
  }, []);

  async function loadWorkspace() {
  try {
    const { data } = await api.get("/connect");
    console.log(data);

    const repositories = JSON.parse(
      data.repositories.content[0].text
    ).items;

    const services = data.services.structuredContent.data;

    setWorkspace({
      ...data,
      repositories,
      services,
    });
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <Header />

        <ConnectionStatus
          githubConnected={workspace.githubConnected}
          signozConnected={workspace.signozConnected}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <ServiceList
            loading={loading}
            services={workspace.services}
          />

          <RepositoryList
            loading={loading}
            repositories={workspace.repositories}
          />

        </div>

        <MappingCard
          loading={loading}
          services={workspace.services}
          repositories={workspace.repositories}
          enabled={
            workspace.githubConnected &&
            workspace.signozConnected
          }
          onSaved={loadWorkspace}
        />

        <ChatWindow
          enabled={workspace.workspaceReady}
        />

      </div>
    </main>
  );
}