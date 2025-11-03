import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { sampleEmployees, Employee } from '@/data/employees';
import { UserPlus, Download, Upload, Shield } from 'lucide-react';
import { toast } from 'sonner';

export default function Employees() {
  const { user: currentUser } = useAuth();
  const [employees, setEmployees] = useState<Employee[]>(sampleEmployees);
  const [searchQuery, setSearchQuery] = useState('');
  const [directionFilter, setDirectionFilter] = useState('All');

  if (currentUser?.role !== 'HR') {
    return (
      <Layout>
        <div className="flex min-h-[400px] items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6 text-center">
              <Shield className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h2 className="mb-2 text-xl font-bold">Access Restricted</h2>
              <p className="text-muted-foreground">
                This page is only accessible to HR personnel.
              </p>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDirection =
      directionFilter === 'All' || emp.direction === directionFilter;

    return matchesSearch && matchesDirection;
  });

  const getRiskBadgeVariant = (risk: string) => {
    if (risk === 'High') return 'destructive';
    if (risk === 'Medium') return 'default';
    return 'secondary';
  };

  const handleExportCSV = () => {
    toast.success('CSV export feature coming soon');
  };

  const handleExportExcel = () => {
    toast.success('Excel export feature coming soon');
  };

  const handleImport = () => {
    toast.success('Import feature coming soon');
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1>Employees Database</h1>
            <p className="text-muted-foreground">Manage employee records and talent data</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={handleImport}>
              <Upload className="h-4 w-4" />
              Import
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleExportCSV}>
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleExportExcel}>
              <Download className="h-4 w-4" />
              Export Excel
            </Button>
            <Button className="gap-2" onClick={() => toast.info('Add employee feature coming soon')}>
              <UserPlus className="h-4 w-4" />
              Add Employee
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-6 md:grid-cols-5">
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{employees.length}</div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Operations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{employees.filter((e) => e.direction === 'Operations').length}</div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Finance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{employees.filter((e) => e.direction === 'Finance').length}</div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Sales & Marketing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{employees.filter((e) => e.direction === 'Sales & Marketing').length}</div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">IT</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{employees.filter((e) => e.direction === 'IT').length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Employee Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex flex-wrap gap-4">
              <Input
                placeholder="Search by name, title, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
              />
              <Select value={directionFilter} onValueChange={setDirectionFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Directions</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Sales & Marketing">Sales & Marketing</SelectItem>
                  <SelectItem value="IT">IT</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex-1" />
              <p className="self-center text-sm text-muted-foreground">
                Showing {filteredEmployees.length} of {employees.length} employees
              </p>
            </div>

            {/* Employees Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="pb-3 text-left text-sm font-medium">ID</th>
                    <th className="pb-3 text-left text-sm font-medium">Name</th>
                    <th className="pb-3 text-left text-sm font-medium">Job Title</th>
                    <th className="pb-3 text-left text-sm font-medium">Grade</th>
                    <th className="pb-3 text-left text-sm font-medium">Direction</th>
                    <th className="pb-3 text-left text-sm font-medium">Department</th>
                    <th className="pb-3 text-center text-sm font-medium">Performance</th>
                    <th className="pb-3 text-center text-sm font-medium">Potential</th>
                    <th className="pb-3 text-left text-sm font-medium">Risk</th>
                    <th className="pb-3 text-left text-sm font-medium">Readiness</th>
                    <th className="pb-3 text-left text-sm font-medium">Next Role</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.id} className="border-b last:border-0 hover:bg-accent/50">
                      <td className="py-3 text-sm">{emp.id}</td>
                      <td className="py-3">
                        <p className="font-medium">{emp.name}</p>
                      </td>
                      <td className="py-3 text-sm">{emp.jobTitle}</td>
                      <td className="py-3 text-sm">{emp.jobGrade}</td>
                      <td className="py-3 text-sm">{emp.direction}</td>
                      <td className="py-3 text-sm">{emp.department}</td>
                      <td className="py-3 text-center">
                        <Badge variant="outline">{emp.performance}/3</Badge>
                      </td>
                      <td className="py-3 text-center">
                        <Badge variant="outline">{emp.evolutionPotential}/3</Badge>
                      </td>
                      <td className="py-3">
                        <Badge variant={getRiskBadgeVariant(emp.riskOfLoss)}>
                          {emp.riskOfLoss}
                        </Badge>
                      </td>
                      <td className="py-3 text-sm">{emp.readiness}</td>
                      <td className="py-3 text-sm">{emp.nextRole}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
