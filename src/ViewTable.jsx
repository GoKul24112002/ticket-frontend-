import React, { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Button, IconButton, Dialog,
  DialogTitle, DialogContent, DialogContentText, DialogActions, TextField
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ViewTable() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);

  // Delete confirmation
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Edit dialog
  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    email: "",
    title: "",
    description: "",
    status: "",
    priority: ""
  });

  // Fetch all tickets
  const fetchTickets = async () => {
    try {
      setLoading(true);
const res = await fetch("http://localhost:4000/api/tickets/get");
      const data = await res.json();
      setTickets(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Delete ticket
  const handleDelete = async (id) => {
    try {
      setLoading(true);
     const res = await fetch(`http://localhost:4000/api/tickets/delete/${id}`, {
  method: "DELETE",
});

      if (!res.ok) throw new Error(`Delete failed (status: ${res.status})`);
      alert("✅ Ticket deleted successfully!");
      await fetchTickets();
    } catch (error) {
      console.error("Delete error:", error);
      alert("❌ Failed to delete ticket.");
    } finally {
      setOpenDelete(false);
      setLoading(false);
    }
  };

  // Open edit dialog and fill current ticket data
  const handleEditOpen = (ticket) => {
    setEditId(ticket._id);
    setEditData({
      email: ticket.email,
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority
    });
    setOpenEdit(true);
  };

  // Update ticket
  const handleEditSave = async () => {
    try {
      setLoading(true);
     const res = await fetch(`http://localhost:4000/api/tickets/update/${editId}`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(editData)
});

      if (!res.ok) throw new Error(`Update failed (status: ${res.status})`);
      alert("✅ Ticket updated successfully!");
      await fetchTickets();
      setOpenEdit(false);
    } catch (error) {
      console.error("Update error:", error);
      alert("❌ Failed to update ticket.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>📋 Ticket Page</h1>

      <TableContainer style={{ marginTop: 24,backgroundColor:"pink",color:"ActiveBorder" }}>
        <Table > 
          <TableHead >
            <TableRow>
              <TableCell sx={{textAlign:"center"}}>Email</TableCell>
              <TableCell sx={{textAlign:"center"}}>User ID</TableCell>
              <TableCell sx={{textAlign:"center"}}>Title</TableCell>
              <TableCell sx={{textAlign:"center"}}>Description</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell sx={{textAlign:"center"}}>Created At</TableCell>
              <TableCell sx={{textAlign:"center"}}>Updated At</TableCell>
              <TableCell sx={{textAlign:"center"}}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={9}>Loading...</TableCell>
              </TableRow>
            )}

            {tickets.map((t) => (
              <TableRow key={t._id}>
                <TableCell sx={{color:"red"}}>{t.email}</TableCell>
                <TableCell sx={{color:"green"}}>{t._id}</TableCell>
                <TableCell sx={{color:"red"}}>{t.title}</TableCell>
                <TableCell sx={{color:"green"}}>{t.description}</TableCell>
                <TableCell sx={{color:"red"}}>{t.status}</TableCell>
                <TableCell sx={{color:"green"}}>{t.priority}</TableCell>
                <TableCell sx={{color:"red"}}>{t.createdAt}</TableCell>
                <TableCell sx={{color:"green"}}>{t.updatedAt}</TableCell>

                <TableCell>
                  {/* Edit button */}
                  <IconButton onClick={() => handleEditOpen(t)} sx={{backgroundColor:"white"}}>
                    <EditIcon />
                  </IconButton>

                  {/* Delete button */}
                  <IconButton onClick={() => {
                    setDeleteId(t._id);
                    setOpenDelete(true);
                  }}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle color="error">Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this ticket?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => handleDelete(deleteId)}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <DialogTitle>Edit Ticket</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Email"
            fullWidth
            value={editData.email}
            onChange={(e) => setEditData({ ...editData, email: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Title"
            fullWidth
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Status"
            fullWidth
            value={editData.status}
            onChange={(e) => setEditData({ ...editData, status: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Priority"
            fullWidth
            value={editData.priority}
            onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button color="primary" variant="contained" onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}