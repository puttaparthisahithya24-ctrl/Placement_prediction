def get_test_scores(
    mcq_score: int = None,
    coding_score: int = None,
    student_id: str = None
):
    """
    Manual input now + future MongoDB auto-fetch
    """

    # ==================================
    # ✅ CURRENT MANUAL INPUT MODE
    # ==================================
    if mcq_score is not None and coding_score is not None:
        return {
            "mcq_score": mcq_score,
            "coding_score": coding_score
        }

    # ==================================
    # ✅ FUTURE MONGODB AUTO FETCH MODE
    # ==================================
    # elif student_id:
    #     latest_test = mongo_collection.find_one(
    #         {"student_id": student_id},
    #         sort=[("created_at", -1)]
    #     )
    #
    #     return {
    #         "mcq_score": latest_test["mcq_score"],
    #         "coding_score": latest_test["coding_score"]
    #     }

    return {
        "mcq_score": 0,
        "coding_score": 0
    }