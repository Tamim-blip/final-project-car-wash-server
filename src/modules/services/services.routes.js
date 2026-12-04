import { Router } from "express";
import { servicesCollection } from "../../config/db.js";
import { sendError, sendSuccess } from "../../utils/apiResponse.js";
import { ObjectId } from "mongodb";



/**
 * Service routes.
 * Public browsing and branch-manager service management will be added in Phase 2.
 */
export const servicesRouter = Router();


servicesRouter.post("/", async (req, res) => {
  const now = new Date();

  const result = await servicesCollection.insertOne({
    ...req.body,
    createdAt: now,
    updatedAt: now,
  });

  return sendSuccess(res, {
    status: 201,
    message: "Service created",
    data: { _id: result.insertedId },
  });
});




servicesRouter.get("/", async (req, res) => {
  const { createdBy, branch, search } = req.query;

  const query = {};

  if (createdBy) {
    query.createdBy = createdBy;
  }

  if (branch) {
    query.branch = branch;
  }

  if (search) {
    // Case-insensitive name search; escape special characters so input is safe.
    const safeSearch = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    query.name = { $regex: safeSearch, $options: "i" };
  }

  const services = await servicesCollection
    .find(query)
    .sort({ createdAt: -1 })
    .toArray();

  return sendSuccess(res, { data: services });
});


servicesRouter.get("/:id", async(req, res) => {

  const id = req.params.id
  const service = await servicesCollection.findOne({
    $or: [
      { _id: id },
      ...(ObjectId.isValid(id) ? [{ _id: new ObjectId(id) }] : []),
    ],
  })

  if (!service) {
    return sendError(res, { status: 404, message: "Service not found" })
  }

  return sendSuccess(res, {data : service})
})

