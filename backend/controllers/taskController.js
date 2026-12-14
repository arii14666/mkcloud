const prisma = require("../prisma");

// Mengambil semua data task
exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal mengambil data task"
        });
    }
};

// Mengambil task berdasarkan ID
exports.getTaskById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: "ID tidak valid"
            });
        }

        const task = await prisma.task.findUnique({
            where: { id }
        });

        if (!task) {
            return res.status(404).json({
                message: "Task tidak ditemukan"
            });
        }

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal mengambil task"
        });
    }
};

// Menambahkan task
exports.createTask = async (req, res) => {
    try {
        const { title, completed } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Title wajib diisi"
            });
        }

        const task = await prisma.task.create({
            data: {
                title: title.trim(),
                ...(typeof completed === "boolean" ? { completed } : {})
            }
        });

        res.status(201).json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal membuat task"
        });
    }
};

// Memperbarui task
exports.updateTask = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { title, completed } = req.body;

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: "ID tidak valid"
            });
        }

        const data = {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    message: "Title tidak valid"
                });
            }
            data.title = title.trim();
        }

        if (completed !== undefined) {
            if (typeof completed !== "boolean") {
                return res.status(400).json({
                    message: "Completed harus berupa boolean"
                });
            }
            data.completed = completed;
        }

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                message: "Tidak ada data yang diperbarui"
            });
        }

        const task = await prisma.task.update({
            where: { id },
            data
        });

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(error.code === "P2025" ? 404 : 500).json({
            message: "Gagal memperbarui task"
        });
    }
};

// Menghapus task
exports.deleteTask = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: "ID tidak valid"
            });
        }

        const result = await prisma.task.deleteMany({
            where: { id }
        });

        if (result.count === 0) {
            return res.status(200).json({
                message: "Task sudah dihapus atau tidak ditemukan"
            });
        }

        res.status(200).json({
            message: "Task berhasil dihapus"
        });

    } catch (error) {
        console.error("Error DELETE:", error);

        res.status(500).json({
            message: "Terjadi kesalahan saat menghapus task"
        });
    }
};
