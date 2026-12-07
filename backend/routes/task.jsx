
app.put("/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;

  try {
    const task = await prisma.task.update({
      where: {
        id,
      },
      data: {
        title,
        description,
      },
    });

    res.json(task);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Update gagal",
    });
  }
});
