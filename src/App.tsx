import { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    Button,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
    IconButton
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
    Users,
    TrendingUp,
    MessageSquare,
    Edit3,
    Search,
    Plus
} from 'lucide-react';

interface Lead {
    id: number;
    name: string;
    email: string;
    status: 'New' | 'Interested' | 'Nurturing' | 'Closed';
    notes: string;
    score: number;
}

const initialLeads: Lead[] = [
    { id: 1, name: 'Juan Pérez', email: 'juan@example.com', status: 'New', notes: 'Interesado en software CRM', score: 85 },
    { id: 2, name: 'María García', email: 'maria@example.com', status: 'Interested', notes: 'Pendiente de llamada', score: 70 },
    { id: 3, name: 'Carlos López', email: 'carlos@example.com', status: 'Nurturing', notes: 'Envió presupuesto', score: 45 },
    { id: 4, name: 'Ana Martínez', email: 'ana@example.com', status: 'Closed', notes: 'Contrato firmado', score: 100 },
    { id: 5, name: 'Luis Rodríguez', email: 'luis@example.com', status: 'New', notes: 'Vía Facebook Ads', score: 60 },
];

function App() {
    const [leads, setLeads] = useState<Lead[]>(initialLeads);
    const [open, setOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [tempNotes, setTempNotes] = useState('');

    const columns: GridColDef[] = [
        { field: 'id', headerName: 'ID', width: 70 },
        { field: 'name', headerName: 'Nombre', width: 180 },
        { field: 'email', headerName: 'Email', width: 220 },
        {
            field: 'status',
            headerName: 'Estado',
            width: 150,
            renderCell: (params) => {
                const colors = {
                    New: 'info',
                    Interested: 'warning',
                    Nurturing: 'primary',
                    Closed: 'success'
                };
                return <Chip label={params.value as string} color={colors[params.value as keyof typeof colors] as any} size="small" />;
            }
        },
        { field: 'score', headerName: 'Score', type: 'number', width: 100 },
        { field: 'notes', headerName: 'Notas', width: 300 },
        {
            field: 'actions',
            headerName: 'Acciones',
            width: 120,
            renderCell: (params) => (
                <IconButton onClick={() => handleEditClick(params.row)}>
                    <Edit3 className="w-4 h-4 text-indigo-400" />
                </IconButton>
            )
        }
    ];

    const handleEditClick = (lead: Lead) => {
        setSelectedLead(lead);
        setTempNotes(lead.notes);
        setOpen(true);
    };

    const handleSaveNotes = () => {
        if (selectedLead) {
            setLeads(leads.map(l => l.id === selectedLead.id ? { ...l, notes: tempNotes } : l));
        }
        setOpen(false);
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            {/* Sidebar Placeholder */}
            <Box sx={{ width: 240, borderRight: '1px solid rgba(255,255,255,0.1)', p: 3, display: { xs: 'none', md: 'block' } }}>
                <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 'bold', mb: 4, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <TrendingUp className="w-6 h-6" /> MetaGPT Hub
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Button variant="text" sx={{ justifyContent: 'flex-start', color: 'text.secondary' }} startIcon={<Users className="w-5 h-5" />}>Dashboard</Button>
                    <Button variant="text" sx={{ justifyContent: 'flex-start', color: 'text.secondary' }} startIcon={<MessageSquare className="w-5 h-5" />}>Mensajes</Button>
                </Box>
            </Box>

            {/* Main Content */}
            <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
                <Container maxWidth="xl">
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Box>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'white' }}>Análisis de Leads</Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary' }}>Bienvenido al sistema de control autónomo de Antigravity</Typography>
                        </Box>
                        <Button variant="contained" startIcon={<Plus className="w-4 h-4" />} sx={{ borderRadius: 2 }}>
                            Nuevo Lead
                        </Button>
                    </Box>

                    {/* Stats Grid */}
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, mb: 4 }}>
                        {[
                            { title: 'Total Leads', value: leads.length, icon: Users, color: '#6366f1' },
                            { title: 'En Proceso', value: leads.filter(l => l.status !== 'Closed').length, icon: Search, color: '#fbbf24' },
                            { title: 'Cerrados', value: leads.filter(l => l.status === 'Closed').length, icon: TrendingUp, color: '#10b981' },
                        ].map((stat, i) => (
                            <Paper key={i} sx={{ p: 3, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 3, border: '1px solid rgba(255,255,255,0.05)' }}>
                                <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: `${stat.color}20`, color: stat.color }}>
                                    <stat.icon className="w-6 h-6" />
                                </Box>
                                <Box>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{stat.title}</Typography>
                                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'white' }}>{stat.value}</Typography>
                                </Box>
                            </Paper>
                        ))}
                    </Box>

                    {/* Table */}
                    <Paper sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <Box sx={{ height: 450, width: '100%' }}>
                            <DataGrid
                                rows={leads}
                                columns={columns}
                                initialState={{
                                    pagination: { paginationModel: { pageSize: 5 } },
                                }}
                                pageSizeOptions={[5]}
                                checkboxSelection
                                disableRowSelectionOnClick
                                sx={{
                                    border: 'none',
                                    '& .MuiDataGrid-cell': { borderBottom: '1px solid rgba(255,255,255,0.05)' },
                                    '& .MuiDataGrid-columnHeaders': { borderBottom: '2px solid rgba(255,255,255,0.1)' },
                                    '& .MuiDataGrid-footerContainer': { borderTop: '1px solid rgba(255,255,255,0.1)' },
                                }}
                            />
                        </Box>
                    </Paper>
                </Container>
            </Box>

            {/* Edit Dialog */}
            <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { borderRadius: 3, width: 400 } }}>
                <DialogTitle sx={{ fontWeight: 'bold' }}>Editar Notas de Seguimiento</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        value={tempNotes}
                        onChange={(e) => setTempNotes(e.target.value)}
                        sx={{ mt: 1 }}
                        placeholder="Añade tus notas aquí..."
                    />
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setOpen(false)} sx={{ color: 'text.secondary' }}>Cancelar</Button>
                    <Button variant="contained" onClick={handleSaveNotes}>Guardar Cambios</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default App;
