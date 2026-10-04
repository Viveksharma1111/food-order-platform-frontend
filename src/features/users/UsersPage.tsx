import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import { Button, Card, CardActions, CardContent, Chip, Divider, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import { PageHeader } from "../../components/common/PageHeader";
import { EmptyState } from "../../components/feedback/EmptyState";
import { ErrorState } from "../../components/feedback/ErrorState";
import { LoadingState } from "../../components/feedback/LoadingState";
import { useFeedback } from "../../hooks/useFeedback";
import { getApiErrorMessage } from "../../services/api/api-error";
import { usersService } from "../../services/users/users.service";
import type { CreateUserInput, UpdateUserInput, User } from "../../types/api";
import { UserCreateDialog } from "./UserCreateDialog";
import { UserDetailDialog } from "./UserDetailDialog";
import { UserEditDialog } from "./UserEditDialog";

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [detailUser, setDetailUser] = useState<User | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const detailRequest = useRef(0);
  const { notify } = useFeedback();

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try { setUsers(await usersService.list()); }
    catch (cause) { setError(getApiErrorMessage(cause)); }
    finally { setIsLoading(false); }
  }, []);

  useEffect(() => { void loadUsers(); }, [loadUsers]);

  const addUser = async (input: CreateUserInput) => {
    const created = await usersService.create(input);
    setUsers((current) => [...current, created]);
    notify("Staff user created.");
    return created;
  };
  const updateUser = async (id: string, input: UpdateUserInput) => {
    const updated = await usersService.update(id, input);
    setUsers((current) => current.map((user) => user.id === updated.id ? updated : user));
    if (detailUser?.id === updated.id) setDetailUser(updated);
    notify("Staff user updated.");
    return updated;
  };
  const viewUser = async (id: string) => {
    const requestId = ++detailRequest.current;
    setDetailUser(null);
    setDetailLoading(true);
    try {
      const result = await usersService.get(id);
      if (detailRequest.current === requestId) setDetailUser(result);
    } catch (cause) { if (detailRequest.current === requestId) notify(getApiErrorMessage(cause), "error"); }
    finally { if (detailRequest.current === requestId) setDetailLoading(false); }
  };

  return (
    <>
      <PageHeader title="Users" description="Manage administrator and operator accounts." action={<Button variant="contained" startIcon={<PersonAddAlt1OutlinedIcon />} onClick={() => setCreateOpen(true)}>Create user</Button>} />
      {error ? <ErrorState message={error} onRetry={() => void loadUsers()} /> : isLoading ? <LoadingState label="Loading staff users" /> : users.length === 0 ?
        <EmptyState title="No staff users yet" description="Create an administrator or operator account to give your team access to the operations workspace." actionLabel="Create user" onAction={() => setCreateOpen(true)} /> :
        <>
          <TableContainer sx={{ display: { xs: "none", md: "block" }, bgcolor: "background.paper", border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
            <Table aria-label="Staff users">
              <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Role</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
              <TableBody>{users.map((user) => <TableRow key={user.id} hover>
                <TableCell>{user.name}</TableCell><TableCell>{user.email}</TableCell>
                <TableCell><Chip size="small" color={user.role === "ADMIN" ? "primary" : "default"} label={user.role === "ADMIN" ? "Administrator" : "Operator"} /></TableCell>
                <TableCell><Chip size="small" color={user.active ? "success" : "default"} label={user.active ? "Active" : "Inactive"} /></TableCell>
                <TableCell align="right"><Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}><Button size="small" onClick={() => void viewUser(user.id)}>View</Button><Button size="small" onClick={() => setSelectedUser(user)}>Edit</Button></Stack></TableCell>
              </TableRow>)}</TableBody>
            </Table>
          </TableContainer>
          <Stack spacing={1.5} sx={{ display: { xs: "flex", md: "none" } }}>
            {users.map((user) => <Card key={user.id} variant="outlined"><CardContent sx={{ pb: 1 }}>
              <Stack spacing={1}><Typography variant="h3">{user.name}</Typography><Typography color="text.secondary" sx={{ overflowWrap: "anywhere" }}>{user.email}</Typography><Stack direction="row" spacing={1}><Chip size="small" color={user.role === "ADMIN" ? "primary" : "default"} label={user.role === "ADMIN" ? "Administrator" : "Operator"} /><Chip size="small" color={user.active ? "success" : "default"} label={user.active ? "Active" : "Inactive"} /></Stack></Stack>
            </CardContent><Divider /><CardActions><Button size="small" onClick={() => void viewUser(user.id)}>View</Button><Button size="small" onClick={() => setSelectedUser(user)}>Edit</Button></CardActions></Card>)}
          </Stack>
        </>
      }
      <UserCreateDialog open={createOpen} onClose={() => setCreateOpen(false)} onCreate={addUser} />
      <UserEditDialog user={selectedUser} onClose={() => setSelectedUser(null)} onSave={updateUser} />
      <UserDetailDialog user={detailUser} loading={detailLoading} onClose={() => { detailRequest.current += 1; setDetailUser(null); setDetailLoading(false); }} />
    </>
  );
}
