export const WEAK_BELOW = 50;      // under 50% = weak
export const AVERAGE_BELOW = 70;   // 50–69% = average, 70+ = strong

// Builds one exam record with a per-subject breakdown
export function buildResultRecord({ examId, profileId, questionsBySubject, answers }) {
  const subjects = Object.entries(questionsBySubject).map(([subject, qs]) => {
    let correct = 0;

    qs.forEach((q, i) => {
      const userAnswer = answers[`${subject}-${i}`];
      const correctAnswer = q.Answer?.replace(/<[^>]*>/g, "").trim();
      if (userAnswer && userAnswer === correctAnswer) correct++;
    });

    const total = qs.length;
    return {
      subject,
      correct,
      total,
      percent: total ? Math.round((correct / total) * 100) : 0
    };
  });

  const score = subjects.reduce((sum, s) => sum + s.correct, 0);
  const total = subjects.reduce((sum, s) => sum + s.total, 0);

  return {
    examId,
    profileId,
    takenAt: new Date().toISOString(),
    score,
    total,
    percent: total ? Math.round((score / total) * 100) : 0,
    subjects
  };
}

// Averages each subject across all of a profile's exams
export function getSubjectAverages(results) {
  const acc = {};

  results.forEach((r) =>
    r.subjects?.forEach((s) => {
      if (!acc[s.subject]) acc[s.subject] = { correct: 0, total: 0 };
      acc[s.subject].correct += s.correct;
      acc[s.subject].total += s.total;
    })
  );

  return Object.entries(acc).map(([subject, { correct, total }]) => {
    const percent = total ? Math.round((correct / total) * 100) : 0;
    const level = percent < WEAK_BELOW ? "weak" : percent < AVERAGE_BELOW ? "average" : "strong";
    return { subject, percent, attempts: total, level };
  });
}

// Weakest subjects first
export function getRecommendations(results) {
  return getSubjectAverages(results)
    .sort((a, b) => a.percent - b.percent)
    .map((s) => ({
      ...s,
      message:
        s.level === "weak"
          ? `Boost your ${s.subject} score`
          : s.level === "average"
          ? `Keep improving ${s.subject}`
          : `You're doing well in ${s.subject}`
    }));
}