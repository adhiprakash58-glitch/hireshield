import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // If ID is provided, get single record
    if (id) {
      const analysis = await db.jobAnalysis.findUnique({
        where: { id },
      });

      if (!analysis) {
        return NextResponse.json(
          { success: false, error: 'Record not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        record: {
          id: analysis.id,
          jobTitle: analysis.jobTitle,
          company: analysis.company,
          location: analysis.location,
          result: analysis.result,
          confidence: analysis.confidence,
          riskScore: analysis.riskScore,
          createdAt: analysis.createdAt.toISOString(),
        },
      });
    }

    // Get all records, ordered by most recent first
    const records = await db.jobAnalysis.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        jobTitle: true,
        company: true,
        location: true,
        result: true,
        confidence: true,
        riskScore: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      records: records.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error('History fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch history' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Record ID is required' },
        { status: 400 }
      );
    }

    // Check if record exists
    const existing = await db.jobAnalysis.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Record not found' },
        { status: 404 }
      );
    }

    // Delete the record
    await db.jobAnalysis.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Record deleted successfully',
    });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete record' },
      { status: 500 }
    );
  }
}
