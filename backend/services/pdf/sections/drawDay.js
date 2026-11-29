const drawDay = (
    doc,
    day
) => {

    doc

        .fontSize(16)

        .fillColor(COLORS.primary)

        .text(`Day ${day.day}`);

    doc.moveDown(0.5);

    day.activities.forEach(activity => {

        doc

            .fillColor(COLORS.black)

            .fontSize(11)

            .text(

                `${activity.time} • ${activity.title}`

            );

        doc

            .fillColor(COLORS.gray)

            .text(activity.description);

        doc.moveDown(0.5);

    });

    doc.moveDown();

};