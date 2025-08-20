import express from 'express';
import multer from 'multer';
import { uploadAndDistribute, getDistributedLists } from '../controllers/listController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only CSV and XLSX are allowed.'), false);
        }
    }
});

router.route('/upload').post(protect, upload.single('file'), uploadAndDistribute);
router.route('/').get(protect, getDistributedLists);

export default router;