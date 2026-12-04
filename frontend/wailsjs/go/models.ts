export namespace main {
	
	export class FileValidationResult {
	    valid: boolean;
	    isDemo: boolean;
	    path: string;
	    error?: string;
	
	    static createFrom(source: any = {}) {
	        return new FileValidationResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.valid = source["valid"];
	        this.isDemo = source["isDemo"];
	        this.path = source["path"];
	        this.error = source["error"];
	    }
	}
	export class SpaceCheckResult {
	    hasSpace: boolean;
	    canBackup: boolean;
	    fileSizeBytes: number;
	    requiredInstallBytes: number;
	    requiredBackupBytes: number;
	
	    static createFrom(source: any = {}) {
	        return new SpaceCheckResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.hasSpace = source["hasSpace"];
	        this.canBackup = source["canBackup"];
	        this.fileSizeBytes = source["fileSizeBytes"];
	        this.requiredInstallBytes = source["requiredInstallBytes"];
	        this.requiredBackupBytes = source["requiredBackupBytes"];
	    }
	}

}

