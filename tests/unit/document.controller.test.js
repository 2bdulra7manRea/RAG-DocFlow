const { uploadDocument } = require('../../controller/document.controller');
const fileEvent = require('../../helpers/event/fileEvent');


jest.mock('../../helpers/event/fileEvent', () => ({
  emit: jest.fn(),
}));

describe('Document Controller', () => {
  let req, res;

  beforeEach(() => {
    req = {
      file: {
        filename: 'test-document.pdf',
        originalname: 'test-document.pdf',
        path: 'helpers/upload/test-document.pdf',
        mimetype: 'application/pdf',
        size: 1024,
      },
    };

    res = {
      json: jest.fn().mockReturnThis(),
      status: jest.fn().mockReturnThis(),
    };
  });

  describe('uploadDocument', () => {
    test('should emit file-uploaded event with correct data', () => {
      uploadDocument(req, res);

      expect(fileEvent.emit).toHaveBeenCalledWith('file-uploaded', {
        filename: 'test-document.pdf',
        originalname: 'test-document.pdf',
        path: 'helpers/upload/test-document.pdf',
        mimetype: 'application/pdf',
        size: 1024,
      });
    });

    test('should return uploaded file info in response', () => {
      uploadDocument(req, res);

      expect(res.json).toHaveBeenCalledWith({
        message: 'uploaded file',
        file: req.file,
      });
    });

    test('should handle missing file gracefully', () => {
      req.file = undefined;
      uploadDocument(req, res);

      expect(fileEvent.emit).not.toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith({
        message: 'uploaded file',
        file: undefined,
      });
    });

    test('should handle file without filename', () => {
      req.file = { originalname: 'test.pdf' };
      uploadDocument(req, res);

      expect(fileEvent.emit).not.toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith({
        message: 'uploaded file',
        file: req.file,
      });
    });
  });
});
