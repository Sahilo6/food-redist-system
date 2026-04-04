function ReportButton({ donationId, addReport }) {

  const handleReport = () => {

    const reason = prompt("Enter reason for reporting this donation:");

    if(reason){

      addReport({
        id: Date.now(),
        donationId: donationId,
        reason: reason
      });

    }

  };

  return (
    <button onClick={handleReport}>
      Report
    </button>
  );
}

export default ReportButton;