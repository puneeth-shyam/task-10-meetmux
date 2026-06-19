const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');
const { validateRecord } = require('../middleware/validation');

router.post('/', validateRecord, recordController.createRecord);
router.get('/', recordController.getRecords);
router.get('/:id', recordController.getRecordById);
router.put('/:id', validateRecord, recordController.updateRecord);
router.delete('/:id', recordController.deleteRecord);

module.exports = router;
