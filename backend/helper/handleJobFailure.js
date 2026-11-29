export const handleJobFailure = (
    job,
    error
) => {

    console.error(error);

    const maxAttempts =
        job.opts?.attempts ?? 1;

    const isLastAttempt =
        job.attemptsMade >= maxAttempts - 1;

    return {
        isLastAttempt,
        maxAttempts
    };

};