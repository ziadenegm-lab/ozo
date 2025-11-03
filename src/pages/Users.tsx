import { useState } from 'react';
import { useAuth, sampleUsers, User } from '@/contexts/AuthContext';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { UserPlus, Edit, Trash2, Shield } from 'lucide-react';
import { toast } from 'sonner';

export default function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>(sampleUsers);
  const [searchQuery, setSearchQuery] = useState('');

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

  const filteredUsers = users.filter(
    (user) =>
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePermissionChange = (userId: string, permission: keyof User['permissions'], value: boolean) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId 
          ? { ...user, permissions: { ...user.permissions, [permission]: value } }
          : user
      )
    );
    toast.success('Permission updated successfully');
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1>Users Management</h1>
            <p className="text-muted-foreground">Manage user accounts and permissions</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <UserPlus className="h-4 w-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
              </DialogHeader>
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                toast.success('User added successfully!');
              }}>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="Enter full name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input id="username" placeholder="Enter username" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Enter email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <select id="role" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    <option value="Manager">Manager</option>
                    <option value="HR">HR</option>
                  </select>
                </div>
                <Button type="submit" className="w-full">Create User</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{users.length}</div>
              <p className="text-xs text-muted-foreground">Active accounts</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Managers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {users.filter((u) => u.role === 'Manager').length}
              </div>
              <p className="text-xs text-muted-foreground">Manager accounts</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">HR Staff</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {users.filter((u) => u.role === 'HR').length}
              </div>
              <p className="text-xs text-muted-foreground">HR accounts</p>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>User List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <Input
                placeholder="Search by name, username, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
              />
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="pb-3 text-left text-sm font-medium">User</th>
                    <th className="pb-3 text-left text-sm font-medium">Username</th>
                    <th className="pb-3 text-left text-sm font-medium">Role</th>
                    <th className="pb-3 text-left text-sm font-medium">Department</th>
                    <th className="pb-3 text-left text-sm font-medium">Key Permissions</th>
                    <th className="pb-3 text-right text-sm font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b last:border-0">
                      <td className="py-4">
                        <div>
                          <p className="font-medium">{user.fullName}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </td>
                      <td className="py-4 text-sm">{user.username}</td>
                      <td className="py-4">
                        <Badge variant={user.role === 'HR' ? 'default' : 'secondary'}>
                          {user.role}
                        </Badge>
                      </td>
                      <td className="py-4 text-sm">{user.department}</td>
                      <td className="py-4">
                        <div className="flex flex-col gap-1">
                          {user.permissions.canManageUsers && (
                            <span className="text-xs text-muted-foreground">✓ Manage Users</span>
                          )}
                          {user.permissions.canExportReportsToPDF && (
                            <span className="text-xs text-muted-foreground">✓ Export Reports</span>
                          )}
                          {user.permissions.canEditAllAssessments && (
                            <span className="text-xs text-muted-foreground">✓ Edit Assessments</span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toast.info('Edit user feature coming soon')}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toast.info('Delete user feature coming soon')}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Permissions Matrix */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Permissions Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="pb-3 text-left font-medium">User</th>
                    <th className="pb-3 text-center font-medium">Assess</th>
                    <th className="pb-3 text-center font-medium">View All</th>
                    <th className="pb-3 text-center font-medium">Edit</th>
                    <th className="pb-3 text-center font-medium">Manage Users</th>
                    <th className="pb-3 text-center font-medium">Export PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b last:border-0">
                      <td className="py-3">
                        <p className="font-medium">{user.fullName}</p>
                        <p className="text-xs text-muted-foreground">{user.role}</p>
                      </td>
                      <td className="py-3 text-center">
                        <Checkbox 
                          checked={user.permissions.canAssessEmployees} 
                          onCheckedChange={(checked) => handlePermissionChange(user.id, 'canAssessEmployees', checked as boolean)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <Checkbox 
                          checked={user.permissions.canViewAllAssessments} 
                          onCheckedChange={(checked) => handlePermissionChange(user.id, 'canViewAllAssessments', checked as boolean)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <Checkbox 
                          checked={user.permissions.canEditAllAssessments} 
                          onCheckedChange={(checked) => handlePermissionChange(user.id, 'canEditAllAssessments', checked as boolean)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <Checkbox 
                          checked={user.permissions.canManageUsers} 
                          onCheckedChange={(checked) => handlePermissionChange(user.id, 'canManageUsers', checked as boolean)}
                        />
                      </td>
                      <td className="py-3 text-center">
                        <Checkbox 
                          checked={user.permissions.canExportReportsToPDF} 
                          onCheckedChange={(checked) => handlePermissionChange(user.id, 'canExportReportsToPDF', checked as boolean)}
                        />
                      </td>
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
