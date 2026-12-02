import fs from 'fs';

export class DataHelper {

    static getTestData<T>(
        filePath: string,
        testCaseId: string
    ): T {

        const jsonData = JSON.parse(
            fs.readFileSync(
                filePath,
                'utf-8'
            )
        );

        return jsonData[testCaseId];
    }
}