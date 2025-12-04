import { LabInfo, PatientInfo } from '@/types/report';
import Barcode from 'react-barcode';

interface ReportHeaderProps {
  labInfo: LabInfo;
  patientInfo: PatientInfo;
  reportTitle: string;
  editable?: boolean;
  onLabInfoChange?: (info: LabInfo) => void;
  onPatientInfoChange?: (info: PatientInfo) => void;
}

export function ReportHeader({
  labInfo,
  patientInfo,
  reportTitle,
  editable = false,
  onLabInfoChange,
  onPatientInfoChange,
}: ReportHeaderProps) {
  const handleLabChange = (field: keyof LabInfo, value: string) => {
    if (onLabInfoChange) {
      onLabInfoChange({ ...labInfo, [field]: value });
    }
  };

  const handlePatientChange = (field: keyof PatientInfo, value: string) => {
    if (onPatientInfoChange) {
      onPatientInfoChange({ ...patientInfo, [field]: value });
    }
  };

  return (
    <div className="report-header text-black">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          {editable ? (
            <input
              type="text"
              value={labInfo.name}
              onChange={(e) => handleLabChange('name', e.target.value)}
              className="text-2xl font-bold text-white bg-transparent  border-black/30 w-full focus:outline-none focus:border-black mb-2"

              placeholder="Lab Name"
            />
          ) : (
            <h1 className="text-2xl font-bold mb-2">{labInfo.name}</h1>
          )}
          
          <div className="text-sm opacity-90 space-y-1">
            {editable ? (
              <>
                <input
                  type="text"
                  value={labInfo.address}
                  onChange={(e) => handleLabChange('address', e.target.value)}
                  className="bg-transparent border-black/30 w-full text-white focus:outline-none focus:border-black"

                  placeholder="Address"
                />
                <div className="flex gap-4 mt-1">
                  <input
                    type="text"
                    value={labInfo.phone}
                    onChange={(e) => handleLabChange('phone', e.target.value)}
                   className="bg-transparent border-black/30 w-full text-white focus:outline-none focus:border-black"

                    placeholder="Phone"
                  />
                  <input
                    type="email"
                    value={labInfo.email}
                    onChange={(e) => handleLabChange('email', e.target.value)}
                   className="bg-transparent border-black/30 w-full text-white focus:outline-none focus:border-black"

                    placeholder="Email"
                  />
                </div>
              </>
            ) : (
              <>
                <p>{labInfo.address}</p>
                <p>Phone: {labInfo.phone} | Email: {labInfo.email}</p>
              </>
            )}
          </div>
        </div>
        
        <div className="text-right">
          <div className="bg-white p-2 rounded inline-block">
            <Barcode
              value={patientInfo.sampleId || 'SAMPLE001'}
              width={1.5}
              height={40}
              fontSize={10}
              margin={0}
            />
          </div>
        </div>
      </div>

     <div className="mt-4 bg-white rounded-lg p-4">

        <h2 className="text-lg font-semibold mb-3 text-center border-b border-black/20 pb-2">
          {reportTitle}
        </h2>
        
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
          <div className="flex">
            <span className="font-medium w-32">Patient Name:</span>
            {editable ? (
              <input
                type="text"
                value={patientInfo.name}
                onChange={(e) => handlePatientChange('name', e.target.value)}
                className="bg-transparent border-b border-black/30 flex-1 focus:outline-none focus:border-black"
                placeholder="Enter patient name"
              />
            ) : (
              <span>{patientInfo.name}</span>
            )}
          </div>
          
          <div className="flex">
            <span className="font-medium w-32">Sample ID:</span>
            {editable ? (
              <input
                type="text"
                value={patientInfo.sampleId}
                onChange={(e) => handlePatientChange('sampleId', e.target.value)}
                className="bg-transparent border-b border-black/30 flex-1 focus:outline-none focus:border-black"
                placeholder="Enter sample ID"
              />
            ) : (
              <span>{patientInfo.sampleId}</span>
            )}
          </div>
          
          <div className="flex">
            <span className="font-medium w-32">Age/Gender:</span>
            {editable ? (
              <div className="flex gap-2 flex-1">
                <input
                  type="text"
                  value={patientInfo.age}
                  onChange={(e) => handlePatientChange('age', e.target.value)}
                  className="bg-transparent border-b border-black/30 w-16 focus:outline-none focus:border-black"
                  placeholder="Age"
                />
                <span>/</span>
                <select
                  value={patientInfo.gender}
                  onChange={(e) => handlePatientChange('gender', e.target.value)}
                  className="bg-transparent border-b border-black/30 focus:outline-none focus:border-black"
                >
                  <option value="" className="text-black">Select</option>
                  <option value="Male" className="text-black">Male</option>
                  <option value="Female" className="text-black">Female</option>
                  <option value="Other" className="text-black">Other</option>
                </select>
              </div>
            ) : (
              <span>{patientInfo.age} / {patientInfo.gender}</span>
            )}
          </div>
          
          <div className="flex">
            <span className="font-medium w-32">Collected At:</span>
            {editable ? (
              <input
                type="datetime-local"
                value={patientInfo.collectedAt}
                onChange={(e) => handlePatientChange('collectedAt', e.target.value)}
                className="bg-transparent border-b border-black/30 flex-1 focus:outline-none focus:border-black"
              />
            ) : (
              <span>{new Date(patientInfo.collectedAt).toLocaleString()}</span>
            )}
          </div>
          
          <div className="flex">
            <span className="font-medium w-32">Referred By:</span>
            {editable ? (
              <input
                type="text"
                value={patientInfo.referredBy}
                onChange={(e) => handlePatientChange('referredBy', e.target.value)}
                className="bg-transparent border-b border-black/30 flex-1 focus:outline-none focus:border-black"
                placeholder="Doctor name"
              />
            ) : (
              <span>{patientInfo.referredBy}</span>
            )}
          </div>
          
          <div className="flex">
            <span className="font-medium w-32">Reported At:</span>
            {editable ? (
              <input
                type="datetime-local"
                value={patientInfo.reportedAt}
                onChange={(e) => handlePatientChange('reportedAt', e.target.value)}
                className="bg-transparent border-b border-black/30 flex-1 focus:outline-none focus:border-black"
              />
            ) : (
              <span>{new Date(patientInfo.reportedAt).toLocaleString()}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
