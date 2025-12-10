import React, { useState, useEffect } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ChevronDown, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { usePage } from '@inertiajs/react';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
type SidebarData = Record<string, any>;
import AppLayout  from "@/layouts/app-layout";

interface SidebarTreeCrudProps {
  nodes: SidebarData;
  onChange: (obj: SidebarData) => void;
  parentPath?: string[];
  parentLabel?: string;
  level?: number;
}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
const isObject = (v: any): v is object => typeof v === "object" && v !== null && !Array.isArray(v);

function SidebarTreeCrud({
  nodes,
  onChange,
  parentPath = [],
//   parentLabel = "",
  level = 0,
}: SidebarTreeCrudProps) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [newKey, setNewKey] = useState<Record<string, string>>({});
  const [newValue, setNewValue] = useState<Record<string, string>>({});

  // Expand/collapse per node
  const toggle = (key: string) =>
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  // Helper: get value by path array
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function getValueByPath(obj: SidebarData, pathArr: string[]): any {
    if (pathArr.length === 0) return obj;
    return pathArr.reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

     // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function setValueByPath(obj: SidebarData, pathArr: string[], value: any): SidebarData {
    if (pathArr.length === 0) return value;
    const [head, ...rest] = pathArr;
    return {
      ...obj,
      [head]: setValueByPath(obj[head] ?? {}, rest, value),
    };
  }

  // Add child key/value
  const handleAdd = (pathArr: string[]) => {
    const pathKey = pathArr.join(".");
    const key = newKey[pathKey] || "";
    const value = newValue[pathKey] || "";
    if (!key.trim() || !value.trim()) {
      toast.error("Key dan value harus diisi");
      return;
    }
    const parent = getValueByPath(nodes, pathArr);
    if (parent && parent[key]) {
      toast.error("Key sudah ada!");
      return;
    }
    const updated = setValueByPath(nodes, pathArr, {
      ...parent,
      [key]: value,
    });
    onChange(updated);
    setNewKey((prev) => ({ ...prev, [pathKey]: "" }));
    setNewValue((prev) => ({ ...prev, [pathKey]: "" }));
  };

  // Edit
  const handleEdit = (pathArr: string[], key: string, value: string) => {
    const parent = getValueByPath(nodes, pathArr);
    const updated = setValueByPath(nodes, pathArr, {
      ...parent,
      [key]: value,
    });
    onChange(updated);
  };

  // Delete
  const handleDelete = (pathArr: string[], key: string) => {
    const parent = getValueByPath(nodes, pathArr);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { [key]: _, ...rest } = parent;
    const updated = setValueByPath(nodes, pathArr, rest);
    onChange(updated);
  };

  // Render tree
  return (
    <div style={{ paddingLeft: level * 16 }}>
      {Object.entries(nodes || {}).map(([key, value]) => {
        const thisPath = [...parentPath, key];
        const pathKey = thisPath.join(".");
        const label = key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        if (isObject(value)) {
          return (
            <div key={pathKey} className="border rounded-lg bg-white/80 shadow p-4 mb-2">
              <div className="flex items-center mb-2 cursor-pointer select-none">
                <span className="mr-2" onClick={() => toggle(pathKey)}>
                  {open[pathKey] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                </span>
                <span className="font-bold text-blue-600 flex-1" onClick={() => toggle(pathKey)}>
                  {label}
                </span>
              </div>
              {open[pathKey] && (
                <div style={{ paddingLeft: 16 }}>
                  {/* Add child input */}
                  <div className="flex items-center gap-2 mb-4">
                    <Input
                      placeholder="Key baru"
                      value={newKey[pathKey] || ""}
                      onChange={(e) =>
                        setNewKey((prev) => ({
                          ...prev,
                          [pathKey]: e.target.value,
                        }))
                      }
                      className="max-w-[120px]"
                    />
                    <Input
                      placeholder="Value baru"
                      value={newValue[pathKey] || ""}
                      onChange={(e) =>
                        setNewValue((prev) => ({
                          ...prev,
                          [pathKey]: e.target.value,
                        }))
                      }
                      className="max-w-[160px]"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAdd(thisPath)}
                    >
                      Tambah
                    </Button>
                  </div>
                  <SidebarTreeCrud
                    nodes={value}
                    onChange={(newChildObj) => {
                      const updated = setValueByPath(nodes, thisPath, newChildObj);
                      onChange(updated);
                    }}
                    parentPath={thisPath}
                    level={level + 1}
                  />
                </div>
              )}
            </div>
          );
        }
        // Value is string
        return (
          <div
            key={pathKey}
            className="flex items-center gap-2 p-3 mb-2 border rounded bg-white shadow"
          >
            <Label className="min-w-[120px] font-bold">{label}</Label>
            <Input
              value={value}
              onChange={(e) => handleEdit(parentPath, key, e.target.value)}
              className="flex-1 max-w-[340px]"
            />
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleDelete(parentPath, key)}
            >
              Hapus
            </Button>
          </div>
        );
      })}
      {Object.keys(nodes).length === 0 && (
        <span className="text-gray-400 italic">Kosong</span>
      )}
    </div>
  );
}

export default function LocalesSidebarTreeCrud() {
  const { props } = usePage<{ locale?: string }>();
  const currentLocale = props.locale ?? 'id';

  const [sidebar, setSidebar] = useState<SidebarData>({});
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get(`/dashboard/authorization/locales-json?lang=${currentLocale}`).then((res) => {
      setSidebar(res.data || {});
    });
  }, [currentLocale]);

  const handleChange = (obj: SidebarData) => setSidebar(obj);

  const handleChangeLang = (lang: string) => {
    if (lang !== currentLocale) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.location.href = url.pathname + url.search;
    }
  };

  // Add new root item
  const handleAddRoot = () => {
    if (!newKey.trim() || !newValue.trim()) {
      toast.error("Key dan value harus diisi");
      return;
    }
     /*eslint no-prototype-builtins: "error"*/
//     if (sidebar.hasOwnProperty(newKey)) {
//       toast.error("Key sudah ada!");
//       return;
//     }

    setSidebar((prev) => ({
      ...prev,
      [newKey]: newValue,
    }));
    setNewKey("");
    setNewValue("");
  };

  const handleSave = () => {
    setLoading(true);
    axios
      .put(`/dashboard/authorization/locales?lang=${currentLocale}`, { value: sidebar })
      .then(() => toast.success("Sidebar translation updated"))
      .catch(() => toast.error("Update failed"))
      .finally(() => setLoading(false));
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-8">
      <div className="mb-4 flex items-center gap-4">
        <Label className="text-xl font-bold">Sidebar</Label>
        <Select value={currentLocale} onValueChange={handleChangeLang}>
          <SelectTrigger className="w-20 focus:ring-0">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="id">ID</SelectItem>
            <SelectItem value="en">EN</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Simpan Perubahan"}
        </Button>
      </div>
      <div className="flex items-center gap-2 mb-6">
        <Input
          placeholder="Key baru"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          className="max-w-[180px]"
        />
        <Input
          placeholder="Value baru"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          className="max-w-[260px]"
        />
        <Button onClick={handleAddRoot} variant="outline">
          Tambah
        </Button>
      </div>
      <SidebarTreeCrud nodes={sidebar} onChange={handleChange} />
    </div>
  );
}

LocalesSidebarTreeCrud.layout = (page : React.ReactNode) => <AppLayout children={page} />
